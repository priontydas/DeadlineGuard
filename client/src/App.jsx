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
  useEffect(() => {
    const navEntries = window.performance.getEntriesByType("navigation");
    if (navEntries.length > 0 && navEntries[0].type === "reload") {
      window.location.replace('/'); 
    }
  }, []);
  if (!user) return <Navigate to="/login" replace />;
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
        <Route path="/" element={<><Navbar /><LandingPage /><Footer /></>} />
        <Route path="/login" element={<PublicRoute><Navbar /><Login /><Footer /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Navbar /><Register /><Footer /></PublicRoute>} />
        <Route path="/features" element={<><Navbar /><FeaturesPage /><Footer /></>} />
        <Route path="/demo" element={<><Navbar /><DemoDashboard /><Footer /></>} />
        
        <Route path="/about" element={<><Navbar /><AboutUs /><Footer /></>} />
        <Route path="/pricing" element={<><Navbar /><PricingPage /><Footer /></>} />
        <Route path="/help" element={<><Navbar /><HelpCenter /><Footer /></>} />
        <Route path="/community" element={<><Navbar /><Community /><Footer /></>} />
        <Route path="/forum" element={<><Navbar /><Forum /><Footer /></>} />
        <Route path="/notes" element={<><Navbar /><Notes /><Footer /></>} />
        <Route path="/privacy" element={<><Navbar /><PrivacyPolicy /><Footer /></>} />
        <Route path="/terms" element={<><Navbar /><TermsOfService /><Footer /></>} />
        <Route path="/universities" element={<><Navbar /><ForUniversities /><Footer /></>} />
        <Route path="/careers" element={<><Navbar /><Careers /><Footer /></>} />
        <Route path="/study-groups" element={<><Navbar /><StudyGroups /><Footer /></>} />
        <Route path="/developers" element={<><Navbar /><Developers /><Footer /></>} />
        <Route path="/reviews" element={<><Navbar /><Reviews /><Footer /></>} />

        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/my-tasks" element={<MyTasks />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/focus" element={<FocusTimer />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/calendar" element={<Calendar />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;