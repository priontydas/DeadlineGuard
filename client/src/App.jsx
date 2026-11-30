import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import AppLayout from './AppLayout';
import Navbar from './Navbar';
import Footer from './Footer';
import LandingPage from './LandingPage';
import Dashboard from './Dashboard';
import MyTasks from './MyTasks';
import Courses from './Courses';
import Analytics from './Analytics';
import FocusTimer from './FocusTimer';
import Login from './Login';
import Register from './Register';
import Settings from './Settings';
import Reviews from './Reviews';
import Calendar from './Calendar';
import FeaturesPage from './FeaturesPage';
import DemoDashboard from './DemoDashboard';

// Footer Pages
import AboutUs from './AboutUs';
import PricingPage from './PricingPage';
import HelpCenter from './HelpCenter';
import Community from './Community';
import Forum from './Forum';
import Notes from './Notes';
import PrivacyPolicy from './PrivacyPolicy';
import TermsOfService from './TermsOfService';
import ForUniversities from './ForUniversities';
import Careers from './Careers';
import StudyGroups from './StudyGroups';
import Developers from './Developers';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem('user');
  const isGuest = localStorage.getItem('isGuest');
  
  useEffect(() => {
    const navEntries = window.performance.getEntriesByType("navigation");
    if (navEntries.length > 0 && navEntries[0].type === "reload") {
      window.location.replace('/'); 
    }
  }, []);

  if (!user && !isGuest) return <Navigate to="/login" replace />;
  return children;
};

const PublicRoute = ({ children }) => {
  const user = localStorage.getItem('user');
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* ================= PUBLIC ROUTES (No Sidebar) ================= */}
        <Route path="/" element={<><Navbar /><LandingPage /><Footer /></>} />
        <Route path="/login" element={<PublicRoute><Navbar /><Login /><Footer /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Navbar /><Register /><Footer /></PublicRoute>} />
        <Route path="/demo" element={<><Navbar /><DemoDashboard /><Footer /></>} />
        <Route path="/pricing" element={<><Navbar /><PricingPage /><Footer /></>} />

        {/* ================= PROTECTED APP ROUTES (With Sidebar) ================= */}
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/my-tasks" element={<MyTasks />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/focus" element={<FocusTimer />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/calendar" element={<Calendar />} />
          
          {/* Ekhon ei page gulo te Sidebar thakbe */}
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/community" element={<Community />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/universities" element={<ForUniversities />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/study-groups" element={<StudyGroups />} />
          <Route path="/developers" element={<Developers />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/about" element={<AboutUs />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;