import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useUserStore } from './stores/userStore';
import { LandingPage } from './pages/LandingPage';
import { Navbar } from './components/Layout/Navbar';
import { Sidebar } from './components/Layout/Sidebar';
import { LoginForm } from './components/Auth/LoginForm';
import { RegisterForm } from './components/Auth/RegisterForm';
import { Dashboard } from './pages/Dashboard';
import { SocialAccounts } from './pages/SocialAccounts';
import { ContentGenerator } from './pages/ContentGenerator';
import { Profile } from './pages/Profile';
import { OnboardingForm } from './pages/OnboardingForm'; // Import the new component
import 'react-datepicker/dist/react-datepicker.css';

function App() {
  const { user } = useUserStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showLanding, setShowLanding] = useState(!user);

  const closeSidebar = () => setSidebarOpen(false);

  const handleGetStarted = () => {
    setAuthMode('register');
    setShowLanding(false);
  };

  const handleLogin = () => {
    setAuthMode('login');
    setShowLanding(false);
  };

  // Check if user needs to complete onboarding
  const needsOnboarding = user && user.needsProfileCompletion;

  // Handle Firebase redirect result on component mount
  // If you need to handle redirect results, implement or import the function here.

  // Show landing page if no user and showLanding is true
  if (!user && showLanding) {
    return (
      <Router>
        <LandingPage onGetStarted={handleGetStarted} onLogin={handleLogin} />
      </Router>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-6">
            <button
              onClick={() => setShowLanding(true)}
              className="text-purple-600 hover:text-purple-700 font-medium text-sm"
            >
              ← Volver al Inicio
            </button>
          </div>
          {authMode === 'login' ? (
            <LoginForm onSwitchToRegister={() => setAuthMode('register')} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setAuthMode('login')} />
          )}
        </div>
      </div>
    );
  }

  // If user is logged in but needs onboarding, show only the onboarding form
  if (needsOnboarding) {
    return (
      <Router>
        <Routes>
          <Route path="/onboarding" element={<OnboardingForm />} />
          <Route path="*" element={<Navigate to="/onboarding" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
        <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="flex">
          <Sidebar 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
            isOpen={sidebarOpen}
            onClose={closeSidebar}
          />
          
          <main className="flex-1 p-6 md:p-8">
            <div className="max-w-7xl mx-auto">
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/social" element={<SocialAccounts />} />
                <Route path="/content" element={<ContentGenerator />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;