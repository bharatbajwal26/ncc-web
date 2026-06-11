import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import PublicLayout from './components/PublicLayout';
import LandingPage from './pages/LandingPage';
import Wings from './pages/Wings';
import Leadership from './pages/Leadership';
import Login from './pages/Login';
import Register from './pages/Register';
import RecruitmentForm from './pages/RecruitmentForm';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import ScanAttendance from './pages/ScanAttendance';
import Camps from './pages/Camps';
import Messages from './pages/Messages';
import AdminPanel from './pages/AdminPanel';
import Recruitments from './pages/Recruitments';
import CMSPortal from './pages/CMSPortal';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/wings" element={<Wings />} />
            <Route path="/leadership" element={<Leadership />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/register-ncc" element={<RecruitmentForm />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
          </Route>

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/camps" element={<Camps />} />
              <Route path="/scan-attendance" element={<ScanAttendance />} />
              <Route path="/attendance" element={<Attendance />} />
              
              {/* Admin & Sub-Admin Routes */}
              <Route element={<ProtectedRoute allowedRoles={['ADMIN', 'SUB_ADMIN']} />}>
                <Route path="/messages" element={<Messages />} />
                <Route path="/recruitments" element={<Recruitments />} />
              </Route>

              {/* Admin Only Routes */}
              <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/cms" element={<CMSPortal />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
