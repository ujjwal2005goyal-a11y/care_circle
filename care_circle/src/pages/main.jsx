const CareCircle = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [moodScore, setMoodScore] = useState(null);
  const [communityMessages, setCommunityMessages] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const user = verifyToken(token);
      if (user) {
        setCurrentUser(user);
        loadUserData(user.email);
      }
    }
  }, []);

  const loadUserData = async (email) => {
    try {
      const savedMood = await window.storage.get(`mood:${email}`);
      if (savedMood) setMoodScore(JSON.parse(savedMood.value).score);

      const messages = await window.storage.list('community:', true);
      if (messages?.keys) {
        const loadedMessages = await Promise.all(
          messages.keys.slice(-50).map(async (key) => {
            const msg = await window.storage.get(key, true);
            return msg ? JSON.parse(msg.value) : null;
          })
        );
        setCommunityMessages(loadedMessages.filter(Boolean).sort((a, b) => a.timestamp - b.timestamp));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleLogin = async (user) => {
    setCurrentUser(user);
    await loadUserData(user.email);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setCurrentUser(null);
    setCurrentPage('dashboard');
  };

  const handleUpdateMood = async (score) => {
    setMoodScore(score);
    try {
      await window.storage.set(`mood:${currentUser.email}`, JSON.stringify({
        score,
        date: new Date().toISOString()
      }));
    } catch (error) {
      console.error('Error saving mood:', error);
    }
  };

  const handleSendCommunityMessage = async (text) => {
    const newMessage = {
      id: Date.now(),
      user: currentUser.name,
      text: text,
      timestamp: Date.now()
    };

    try {
      await window.storage.set(`community:${newMessage.id}`, JSON.stringify(newMessage), true);
      setCommunityMessages([...communityMessages, newMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  if (!currentUser) {
    return <AuthPage onLogin={handleLogin} />;
  }

  const NavButton = ({ icon: Icon, label, page }) => (
    <button
      onClick={() => { setCurrentPage(page); setMobileMenuOpen(false); }}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
        currentPage === page 
          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg' 
          : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 flex">
      {/* Sidebar */}
      <div className={`${mobileMenuOpen ? 'block' : 'hidden'} md:block fixed md:relative z-20 w-64 bg-white h-screen shadow-xl`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <Heart className="w-8 h-8 text-purple-600" />
              <h1 className="text-xl font-bold ml-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Care Circle
              </h1>
            </div>
            <button onClick={() => setMobileMenuOpen(false)} className="md:hidden">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="mb-6 p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
            <p className="text-sm text-gray-600">Welcome back,</p>
            <p className="font-bold text-gray-800 text-lg">{currentUser.name}</p>
          </div>

          <nav className="space-y-2">
            <NavButton icon={Home} label="Dashboard" page="dashboard" />
            <NavButton icon={MessageCircle} label="Mood Check" page="relief" />
            <NavButton icon={Users} label="Community" page="community" />
            <NavButton icon={Stethoscope} label="Psychiatrists" page="doctors" />
            <NavButton icon={BookOpen} label="Resources" page="resources" />
          </nav>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 mt-8 text-red-600 hover:bg-red-50 rounded-lg transition w-full"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="md:hidden p-4 bg-white shadow flex items-center justify-between">
          <button onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center">
            <Heart className="w-6 h-6 text-purple-600" />
            <span className="ml-2 font-bold text-gray-800">Care Circle</span>
          </div>
        </div>

        <div className="p-6 max-w-7xl mx-auto">
          {currentPage === 'dashboard' && (
            <DashboardPage 
              user={currentUser}
              moodScore={moodScore}
              communityCount={communityMessages.length}
              aiSessionCount={0}
              onNavigate={setCurrentPage}
            />
          )}

          {currentPage === 'relief' && (
            <ReliefPage 
              moodScore={moodScore}
              onUpdateMood={handleUpdateMood}
            />
          )}

          {currentPage === 'community' && (
            <CommunityPage 
              user={currentUser}
              messages={communityMessages}
              onSendMessage={handleSendCommunityMessage}
            />
          )}

          {currentPage === 'doctors' && <PsychiatristsPage />}

          {currentPage === 'resources' && <ResourcesPage />}
        </div>
      </div>
    </div>
  );
};

export default CareCircle;