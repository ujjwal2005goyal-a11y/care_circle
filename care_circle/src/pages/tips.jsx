import { useState } from "react";

// Improved single-file React component for preview. It injects scoped CSS at runtime
// so you can paste this into a file (e.g. src/pages/PsychiatristsPage.jsx) and it
// will render with better visuals, accessibility and small behaviour fixes.

const styles = `
:root{
  --accent-1: #9333ea;
  --accent-2: #ec4899;
  --bg-1: #faf5ff;
  --card-bg: #ffffff;
  --glass: rgba(255,255,255,0.6);
  --muted: #6b7280;
}
*{box-sizing:border-box}
html,body,#root{height:100%}
.container{
  min-height:100vh;
  padding:3.5rem 1rem;
  background: linear-gradient(135deg,#fbf8ff 0%, #fff7fb 50%, #f0fbff 100%);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
}
.wrapper{max-width:1200px;margin:0 auto}
.header{ text-align:center; margin-bottom:2.5rem }
.h1{font-size:2.25rem; font-weight:800; color:#111827; margin:0}
.lead{color:var(--muted); margin-top:0.5rem}
.feature-row{display:flex;gap:0.5rem;justify-content:center;flex-wrap:wrap;margin-top:0.75rem}
.feature-badge{background:linear-gradient(90deg,var(--bg-1),#fff); padding:0.5rem 0.75rem;border-radius:999px;border:1px solid rgba(147,51,234,0.08);font-weight:600;color:var(--accent-1);display:inline-flex;gap:0.5rem}

.grid-doctors{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.25rem;margin-bottom:2rem}
.doctor-card{background:var(--card-bg);border-radius:16px;padding:1.25rem;border:1px solid rgba(15,23,42,0.06);box-shadow:0 6px 18px rgba(15,23,42,0.04);transition:transform .28s cubic-bezier(.2,.8,.2,1), box-shadow .28s}
.doctor-card:hover{transform:translateY(-8px);box-shadow:0 20px 40px rgba(15,23,42,0.07)}
.doctor-card.selected{border:2px solid linear-gradient(90deg,var(--accent-1),var(--accent-2));box-shadow:0 20px 50px rgba(147,51,234,0.08)}
.avatar{font-size:3.25rem;text-align:center;margin-bottom:0.5rem}
.name{font-size:1.125rem;font-weight:700;text-align:center}
.spec{color:var(--accent-1);text-align:center;margin-bottom:0.5rem;font-weight:600}
.rating{display:flex;gap:0.25rem;align-items:center;justify-content:center;color:#f59e0b;margin-bottom:0.5rem}
.info{font-size:0.95rem;color:var(--muted);margin-bottom:0.75rem;text-align:center}
.fees{border-top:1px dashed rgba(15,23,42,0.04);padding-top:0.75rem}
.fees-row{display:flex;justify-content:space-between;align-items:center;padding:0.25rem 0}
.select-btn{width:100%;padding:0.6rem;border-radius:10px;border:0;background:#f3f4f6;color:#111827;font-weight:700;cursor:pointer}
.select-btn.selected{background:linear-gradient(90deg,var(--accent-1),var(--accent-2));color:#fff;box-shadow:0 8px 30px rgba(147,51,234,0.16)}

.booking-card{background:linear-gradient(180deg,#fff,#fff);border-radius:20px;padding:1.5rem;border:1px solid rgba(147,51,234,0.05);box-shadow:0 30px 60px rgba(15,23,42,0.06)}
.section-title{font-size:1.4rem;font-weight:800;margin-bottom:0.25rem}
.consult-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:0.75rem}
.consultation-type{border:1px solid rgba(15,23,42,0.06);padding:0.9rem;border-radius:12px;text-align:center;cursor:pointer}
.consultation-type:hover{transform:translateY(-6px);box-shadow:0 12px 30px rgba(15,23,42,0.06)}
.consultation-type.selected{background:linear-gradient(90deg,var(--accent-1),var(--accent-2));color:white;border:0}

.input,select,textarea{width:100%;padding:0.75rem;border-radius:12px;border:1px solid rgba(15,23,42,0.06);font-size:1rem}
.input:focus,select:focus,textarea:focus{outline:none;box-shadow:0 8px 24px rgba(147,51,234,0.08);border-color:var(--accent-1)}
.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
@media (max-width:720px){.consult-grid{grid-template-columns:repeat(1,1fr)}.grid-2{grid-template-columns:1fr}}

.summary{background:linear-gradient(90deg,#faf5ff,#fff7fb);padding:1rem;border-radius:12px;border:1px solid rgba(147,51,234,0.04)}
.summary-row{display:flex;justify-content:space-between;align-items:center;margin:0.4rem 0}
.total-row{display:flex;justify-content:space-between;align-items:center;padding-top:0.6rem;border-top:1px dashed rgba(147,51,234,0.06);margin-top:0.5rem}
.pay-btn{width:100%;padding:0.9rem;border-radius:12px;background:linear-gradient(90deg,var(--accent-1),var(--accent-2));color:#fff;font-weight:800;border:0;cursor:pointer}
.pay-btn:disabled{opacity:0.6;cursor:not-allowed}
.secure-badge{display:inline-flex;gap:0.5rem;align-items:center;padding:0.5rem 0.75rem;border-radius:999px;background:rgba(16,185,129,0.06);color:#065f46;font-weight:700;border:1px solid rgba(16,185,129,0.08)}
.muted{color:var(--muted)}
`;

const PsychiatristsPage = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [consultationType, setConsultationType] = useState("video");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [userDetails, setUserDetails] = useState({ name: "", email: "", phone: "", reason: "" });
  const [isProcessing, setIsProcessing] = useState(false);

  const doctors = [
    { id: "dr1", name: "Dr. Priya Sharma", specialization: "Clinical Psychologist", experience: "12 years", rating: 4.9, reviews: 248, videoFee: 1200, audioFee: 800, chatFee: 500, image: "👩‍⚕️", availability: "Mon-Sat, 9 AM - 6 PM", languages: ["English", "Hindi", "Punjabi"], nextAvailable: "Today, 3:00 PM" },
    { id: "dr2", name: "Dr. Rajesh Kumar", specialization: "Psychiatrist", experience: "15 years", rating: 4.8, reviews: 312, videoFee: 1500, audioFee: 1000, chatFee: 600, image: "👨‍⚕️", availability: "Mon-Fri, 10 AM - 8 PM", languages: ["English", "Hindi"], nextAvailable: "Tomorrow, 10:00 AM" },
    { id: "dr3", name: "Dr. Anjali Mehta", specialization: "Counseling Psychologist", experience: "8 years", rating: 4.7, reviews: 189, videoFee: 1000, audioFee: 700, chatFee: 450, image: "👩‍⚕️", availability: "Tue-Sun, 11 AM - 7 PM", languages: ["English", "Hindi", "Gujarati"], nextAvailable: "Today, 5:00 PM" }
  ];

  const consultationTypes = [
    { id: "video", label: "Video Call", icon: "📹", description: "Face-to-face consultation" },
    { id: "audio", label: "Audio Call", icon: "📞", description: "Voice consultation" },
    { id: "chat", label: "Chat", icon: "💬", description: "Text-based consultation" }
  ];

  const handleInputChange = (e) => setUserDetails(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const getConsultationFee = () => {
    if (!selectedDoctor) return 0;
    const doctor = doctors.find(d => d.id === selectedDoctor);
    if (!doctor) return 0;
    return consultationType === 'video' ? doctor.videoFee : consultationType === 'audio' ? doctor.audioFee : doctor.chatFee;
  };

  const calculateTotal = () => {
    const fee = getConsultationFee();
    const platformFee = Math.round(fee * 0.05);
    const gst = Math.round((fee + platformFee) * 0.18);
    return fee + platformFee + gst;
  };

  const handlePayment = async () => {
    if (!selectedDoctor) { alert('Please select a doctor'); return; }
    if (!appointmentDate || !appointmentTime) { alert('Please select appointment date and time'); return; }
    if (!userDetails.name || !userDetails.email || !userDetails.phone) { alert('Please fill all required details'); return; }

    setIsProcessing(true);

    try {
      const response = await fetch('/api/payment/create-order', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ doctorId: selectedDoctor, consultationType, amount: calculateTotal() * 100, currency: 'INR', appointmentDetails: { date: appointmentDate, time: appointmentTime }, userDetails })
      });
      const order = await response.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY || 'rzp_test_xxxxxxxxx',
        amount: order.amount,
        currency: order.currency,
        name: 'Mental Wellness Platform',
        description: `${consultationType[0].toUpperCase() + consultationType.slice(1)} Consultation`,
        image: '/logo.png',
        order_id: order.id,
        prefill: { name: userDetails.name, email: userDetails.email, contact: userDetails.phone },
        notes: { appointmentDate, appointmentTime, doctorName: doctors.find(d => d.id === selectedDoctor).name },
        theme: { color: 'var(--accent-1)' },
        handler: async function (response) {
          try {
            const verifyResponse = await fetch('/api/payment/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ razorpay_order_id: response.razorpay_order_id, razorpay_payment_id: response.razorpay_payment_id, razorpay_signature: response.razorpay_signature, appointmentId: order.appointmentId }) });
            const result = await verifyResponse.json();
            if (result.success) {
              alert(`🎉 Appointment Booked! Payment ID: ${response.razorpay_payment_id}`);
              // Reset
              setSelectedDoctor(null); setAppointmentDate(''); setAppointmentTime(''); setUserDetails({ name: '', email: '', phone: '', reason: '' });
            } else {
              alert('Payment verification failed. Contact support.');
            }
          } catch (err) { console.error(err); alert('Verification failed. Contact support.'); }
        },
        modal: { ondismiss: function() { setIsProcessing(false); alert('Payment cancelled'); } }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on('payment.failed', function (resp) { alert(`Payment failed: ${resp.error.description}`); setIsProcessing(false); });
      razorpay.open();
      setIsProcessing(false);
    } catch (err) {
      console.error(err); alert('Payment failed. Try again later.'); setIsProcessing(false);
    }
  };

  return (
    <div className="container">
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div className="wrapper">
        <header className="header">
          <h1 className="h1">Book Your <span style={{ background: 'linear-gradient(90deg,var(--accent-1),var(--accent-2))', WebkitBackgroundClip: 'text', color: 'transparent' }}>Consultation</span></h1>
          <p className="lead">Connect with experienced mental health professionals and take the first step towards wellness</p>
          <div className="feature-row">
            <span className="feature-badge">🔒 100% Secure Payment</span>
            <span className="feature-badge">⚡ Instant Confirmation</span>
            <span className="feature-badge">💬 24/7 Support</span>
          </div>
        </header>

        <section className="grid-doctors" aria-label="Doctors list">
          {doctors.map((doctor) => (
            <article key={doctor.id} className={`doctor-card ${selectedDoctor === doctor.id ? 'selected' : ''}`} role="button" tabIndex={0} onKeyDown={(e)=>{ if(e.key==='Enter') setSelectedDoctor(doctor.id)}} onClick={()=>setSelectedDoctor(doctor.id)} aria-pressed={selectedDoctor===doctor.id}>
              <div className="avatar" aria-hidden>{doctor.image}</div>
              <div className="name">{doctor.name}</div>
              <div className="spec">{doctor.specialization}</div>
              <div className="rating"><span>★</span><strong style={{marginLeft:6}}>{doctor.rating}</strong><span style={{marginLeft:6,color:'#9CA3AF'}}>({doctor.reviews})</span></div>
              <div className="info">⏰ Next: {doctor.nextAvailable} • {doctor.availability}</div>

              <div className="fees">
                <div className="fees-row"><div>📹 Video</div><div style={{fontWeight:700,color:'var(--accent-1)'}}>₹{doctor.videoFee}</div></div>
                <div className="fees-row"><div>📞 Audio</div><div style={{fontWeight:700,color:'var(--accent-1)'}}>₹{doctor.audioFee}</div></div>
                <div className="fees-row"><div>💬 Chat</div><div style={{fontWeight:700,color:'var(--accent-1)'}}>₹{doctor.chatFee}</div></div>
              </div>

              <button
                onClick={(e)=>{ e.stopPropagation(); setSelectedDoctor(doctor.id); }}
                className={`select-btn ${selectedDoctor===doctor.id? 'selected': ''}`}
                aria-label={selectedDoctor===doctor.id? `${doctor.name} selected`: `Select ${doctor.name}`}
              >
                {selectedDoctor===doctor.id? '✓ Selected' : 'Select Doctor'}
              </button>
            </article>
          ))}
        </section>

        {selectedDoctor && (
          <section className="booking-card" aria-label="Booking form">
            <h2 className="section-title">Complete Your Booking</h2>
            <p className="muted">Just a few details and you're all set!</p>

            <div style={{marginTop:16}}>
              <label className="muted" style={{display:'block',fontWeight:700,marginBottom:8}}>Choose Consultation Type *</label>
              <div className="consult-grid">
                {consultationTypes.map(type => (
                  <div key={type.id} role="button" tabIndex={0} onKeyDown={(e)=>{ if(e.key==='Enter') setConsultationType(type.id)}} onClick={()=>setConsultationType(type.id)} className={`consultation-type ${consultationType===type.id? 'selected':''}`} aria-pressed={consultationType===type.id}>
                    <div style={{fontSize:22}}>{type.icon}</div>
                    <div style={{fontWeight:800,marginTop:8}}>{type.label}</div>
                    <div style={{fontSize:13,marginTop:6}}>{type.description}</div>
                    <div style={{fontWeight:800,marginTop:8}}>₹{doctors.find(d=>d.id===selectedDoctor)[`${type.id}Fee`]}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{height:1.5,background:'linear-gradient(90deg,transparent,var(--accent-1),transparent)',margin:'1rem 0'}} />

            <div className="grid-2" style={{marginBottom:12}}>
              <div>
                <label style={{fontWeight:700,display:'block',marginBottom:8}}>📅 Appointment Date *</label>
                <input className="input" type="date" value={appointmentDate} onChange={(e)=>setAppointmentDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
              </div>
              <div>
                <label style={{fontWeight:700,display:'block',marginBottom:8}}>⏰ Appointment Time *</label>
                <select className="input" value={appointmentTime} onChange={(e)=>setAppointmentTime(e.target.value)}>
                  <option value="">Select time</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                  <option value="17:00">05:00 PM</option>
                  <option value="18:00">06:00 PM</option>
                </select>
              </div>
            </div>

            <div style={{marginBottom:12}}>
              <label style={{fontWeight:700,display:'block',marginBottom:8}}>👤 Full Name *</label>
              <input name="name" value={userDetails.name} onChange={handleInputChange} className="input" placeholder="Enter your full name" />
            </div>

            <div className="grid-2" style={{marginBottom:12}}>
              <div>
                <label style={{fontWeight:700,display:'block',marginBottom:8}}>📧 Email Address *</label>
                <input name="email" value={userDetails.email} onChange={handleInputChange} className="input" placeholder="your@email.com" />
              </div>
              <div>
                <label style={{fontWeight:700,display:'block',marginBottom:8}}>📱 Phone Number *</label>
                <input name="phone" value={userDetails.phone} onChange={handleInputChange} className="input" placeholder="+91 98765 43210" />
              </div>
            </div>

            <div style={{marginBottom:12}}>
              <label style={{fontWeight:700,display:'block',marginBottom:8}}>📝 Reason for Consultation (Optional)</label>
              <textarea name="reason" value={userDetails.reason} onChange={handleInputChange} className="input" rows={4} placeholder="Brief description..." />
            </div>

            <div className="summary" style={{marginTop:8}}>
              <div className="summary-row"><div>👨‍⚕️ Doctor</div><div style={{fontWeight:800}}>{doctors.find(d=>d.id===selectedDoctor)?.name}</div></div>
              <div className="summary-row"><div>💼 Consultation</div><div style={{fontWeight:800}}>{consultationType}</div></div>
              <div className="summary-row"><div>💰 Fee</div><div style={{fontWeight:800}}>₹{getConsultationFee()}</div></div>
              <div className="summary-row"><div>Platform Fee (5%)</div><div>₹{Math.round(getConsultationFee()*0.05)}</div></div>
              <div className="summary-row"><div>GST (18%)</div><div>₹{Math.round((getConsultationFee()+getConsultationFee()*0.05)*0.18)}</div></div>
              <div className="total-row"><div style={{fontWeight:900}}>Total Amount</div><div style={{fontSize:20,fontWeight:900}}>₹{calculateTotal()}</div></div>
            </div>

            <div style={{marginTop:12}}>
              <button className="pay-btn" disabled={isProcessing} onClick={handlePayment} aria-busy={isProcessing}>
                {isProcessing ? 'Processing...' : `🔒 Pay ₹${calculateTotal()} & Book Appointment`}
              </button>
            </div>

            <div style={{marginTop:12,display:'flex',justifyContent:'center'}}>
              <div className="secure-badge">🔐 Secured by Razorpay</div>
            </div>

            <p style={{marginTop:8,textAlign:'center',color:'var(--muted)'}}>We accept cards, UPI, NetBanking & wallets</p>
          </section>
        )}

      </div>
    </div>
  );
};

export default PsychiatristsPage;
