const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Otp = require('../models/Otp');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const OTP_LENGTH = 4;

// nodemailer transporter
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Verify transporter on startup
transporter.verify()
  .then(() => console.log('✅ Email transporter ready'))
  .catch(err => console.error('❌ Email transporter error:', err.message));

// Helper: generate numeric OTP
function generateOTP(length = OTP_LENGTH) {
  let otp = '';
  for (let i = 0; i < length; i++) {
    otp += Math.floor(Math.random() * 10);
  }
  return otp;
}

// POST /api/auth/send-otp
router.post('/send-otp', async (req, res) => {
  try {
    console.log('📧 Send OTP request received for:', req.body.email);
    
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email is required' 
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid email format' 
      });
    }

    // Check if email exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email already registered. Please login.' 
      });
    }

    // Generate OTP
    const otpPlain = generateOTP();
    console.log('🔢 Generated OTP:', otpPlain, 'for', email);
    
    // Hash OTP before saving
    const otpHash = await bcrypt.hash(otpPlain, 10);
    const expiresAt = new Date(Date.now() + OTP_TTL_MS);

    // Upsert OTP record (remove previous if exists)
    await Otp.findOneAndUpdate(
      { email },
      { 
        otpHash, 
        expiresAt, 
        tries: 0 
      },
      { 
        upsert: true, 
        new: true 
      }
    );

    console.log('💾 OTP saved to database');

    // Send email
    const mailOptions = {
      from: `"Care Circle" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your Care Circle Verification Code',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #14b8a6 0%, #10b981 100%); padding: 30px; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Care Circle</h1>
          </div>
          <div style="background: #f9fafb; padding: 40px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #1f2937; margin-top: 0;">Verify Your Email</h2>
            <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
              Thank you for joining Care Circle! Use the code below to complete your registration:
            </p>
            <div style="background: white; border: 2px dashed #14b8a6; border-radius: 10px; padding: 20px; text-align: center; margin: 30px 0;">
              <div style="font-size: 36px; font-weight: bold; color: #14b8a6; letter-spacing: 8px;">
                ${otpPlain}
              </div>
            </div>
            <p style="color: #6b7280; font-size: 14px;">
              This code will expire in 10 minutes. If you didn't request this code, please ignore this email.
            </p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully to:', email);

    return res.json({ 
      success: true, 
      message: 'OTP sent successfully to your email'
    });

  } catch (err) {
    console.error('❌ Send OTP error:', err);
    return res.status(500).json({ 
      success: false, 
      message: 'Failed to send OTP. Please try again.',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

// POST /api/auth/verify-otp
router.post('/verify-otp', async (req, res) => {
  try {
    console.log('🔍 Verify OTP request for:', req.body.email);
    
    const { email, otp, name, password } = req.body;
    
    if (!email || !otp) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email and OTP are required' 
      });
    }

    // Find OTP record
    const otpRecord = await Otp.findOne({ email });
    
    if (!otpRecord) {
      return res.status(400).json({ 
        success: false, 
        message: 'OTP not found. Please request a new one.' 
      });
    }

    // Check if expired
    if (otpRecord.expiresAt < Date.now()) {
      await otpRecord.deleteOne();
      return res.status(400).json({ 
        success: false, 
        message: 'OTP has expired. Please request a new one.' 
      });
    }

    // Check max tries
    if (otpRecord.tries >= 5) {
      await otpRecord.deleteOne();
      return res.status(400).json({ 
        success: false, 
        message: 'Too many failed attempts. Please request a new OTP.' 
      });
    }

    // Compare OTP
    const match = await bcrypt.compare(otp, otpRecord.otpHash);
    
    if (!match) {
      otpRecord.tries = (otpRecord.tries || 0) + 1;
      await otpRecord.save();
      
      return res.status(400).json({ 
        success: false, 
        message: `Invalid OTP. ${5 - otpRecord.tries} attempts remaining.` 
      });
    }

    console.log('✅ OTP verified successfully');

    // Delete OTP record
    await otpRecord.deleteOne();

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ 
        success: false, 
        message: 'User already exists. Please login.' 
      });
    }

    // Validate registration data
    if (!name || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name and password are required' 
      });
    }

    if (password.length < 6) {
      return res.status(400).json({ 
        success: false, 
        message: 'Password must be at least 6 characters' 
      });
    }

    // Create new user
    const hashedPassword = await bcrypt.hash(password, 10);
    user = new User({ 
      name, 
      email, 
      password: hashedPassword 
    });
    await user.save();

    console.log('✅ User created:', email);

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user._id, 
        email: user.email, 
        name: user.name 
      }, 
      JWT_SECRET, 
      { expiresIn: '7d' }
    );

    return res.status(201).json({
      success: true,
      message: 'Registration successful',
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email 
      }
    });

  } catch (err) {
    console.error('❌ Verify OTP error:', err);
    return res.status(500).json({ 
      success: false, 
      message: 'OTP verification failed. Please try again.',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email and password are required' 
      });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password' 
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password' 
      });
    }

    // Generate token
    const token = jwt.sign(
      { 
        userId: user._id, 
        email: user.email, 
        name: user.name 
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.json({
      success: true,
      message: 'Login successful',
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email 
      }
    });

  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ 
      success: false, 
      message: 'Login failed' 
    });
  }
});

module.exports = router;