import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Community from './components/Community';
import Professional from './components/Professional';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ZenChat from './components/ZenChat';
import GuidedMeditation from './components/GuidedMeditation';
import SoundHealing from './components/SoundHealing';
import Marketplace from './components/Marketplace';
import WellnessEvents from './components/WellnessEvents';
import PersonalizedSessions from './components/PersonalizedSessions';
import DiscussionRooms from './components/DiscussionRooms';
import ProfessionalPage from './components/ProfessionalPage';
import Login from './components/Login';
import SplashCursor from './components/SplashCursor';
import SplashScreen from './components/SplashScreen';
import RegisterEvent from './components/RegisterEvent';
import RoomDetails from './components/RoomDetails';
import CreateRoom from './components/CreateRoom';
import RegistrationForm from './components/RegistrationForm';
import Profile from './components/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './contexts/AuthContext';

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showSplash, setShowSplash] = useState(false);
  // const [splashCompleted, setSplashCompleted] = useState(false);
  const splashAutoShown = useRef(false);
  const splashTriggeredByClick = useRef(false);

  // Only auto-show splash on first home page load (not on navigation)
  useEffect(() => {
    if (location.pathname === '/' && !splashAutoShown.current) {
            setShowSplash(true);
      splashAutoShown.current = true;
          }
  }, []); // Only run on first mount

  // Handler for Nirvaha click
  const handleNirvahaClick = () => {
    splashTriggeredByClick.current = true;
          setShowSplash(true);
    setShowSplash(true);
  };
  const handleSplashFinish = () => {
    console.log('[App] Splash finished, starting landing page animation immediately');
    setShowSplash(false);
    // setSplashCompleted(true); // removed unused
    setShowSplash(false);
    if (splashTriggeredByClick.current) {
      splashTriggeredByClick.current = false;
      if (location.pathname !== '/') {
        navigate('/');
      }
    }
  };

  const handleFlyToHeader = () => {
    console.log('Splash text flying to header position');
  };

  // Temporary function to force splash for testing
  const forceShowSplash = () => {
    console.log('[App] Force showing splash for testing');
    localStorage.removeItem('splashShown');
    setShowSplash(true);
    // setSplashCompleted(false); // removed unused
  };

  // Add to window for testing (remove in production)
  React.useEffect(() => {
    (window as any).forceShowSplash = forceShowSplash;
    console.log('[App] Force splash function available: window.forceShowSplash()');
  }, []);

  // Debug: log when showSplash changes
  useEffect(() => {
    console.log('[App] showSplash:', showSplash);
  }, [showSplash]);

  return (
    <>
      <Header onNirvahaClick={handleNirvahaClick} />
      <div className="min-h-screen">
        <SplashCursor />
        {showSplash && (
          <SplashScreen 
            onFinish={() => { console.log('[App] SplashScreen onFinish called'); handleSplashFinish(); }}
            onFlyToHeader={handleFlyToHeader}
          />
        )}
        <main 
          style={{ 
            opacity: showSplash ? 0 : 1,
            transform: showSplash ? 'translateY(100vh) scale(0.95)' : 'translateY(0) scale(1)',
            transition: 'opacity 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            willChange: 'transform, opacity',
            position: 'relative',
            zIndex: showSplash ? -1 : 1
          }}
        >
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                {user && <Services />}
                <Community />
                <Professional />
                <Contact />
              </>
            } />
            <Route path="/community" element={<Community />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/zenchat" element={<ZenChat />} />
            <Route path="/guided-meditation" element={<GuidedMeditation />} />
            <Route path="/sound-healing" element={<SoundHealing />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/events" element={<WellnessEvents />} />
            <Route path="/personalized-sessions" element={<PersonalizedSessions />} />
            <Route path="/register" element={<RegistrationForm />} />
            <Route path="/discussion-rooms" element={<DiscussionRooms />} />
            <Route path="/room-details" element={<RoomDetails />} />
            <Route path="/create-room" element={<CreateRoom />} />
            <Route path="/professional" element={<ProfessionalPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register-event" element={<RegisterEvent />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/services" element={<ProtectedRoute><Services /></ProtectedRoute>} />
          </Routes>
        </main>
        {location.pathname !== '/login' && location.pathname !== '/register' && <Footer />}
      </div>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

// Tracks whether the splash screen has completed (for possible future use)

// (Already declared inside App component)
