import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

import Login from './components/Auth/Login';
import ForgotPassword from './components/Auth/ForgotPassword';
import DashboardLayout from './components/Layout/DashboardLayout';

import AdminDashboard from './components/Admin/Dashboard';
import ManageStudents from './components/Admin/ManageStudents';
import ManageFaculty from './components/Admin/ManageFaculty';
import ManageProjects from './components/Admin/ManageProjects';
import ManageGroups from './components/Admin/ManageGroups';
import ManagePhases from './components/Admin/ManagePhases';
import Analytics from './components/Admin/Analytics';
import ActivityTimeline from './components/Admin/ActivityTimeline';

import FacultyDashboard from './components/Faculty/Dashboard';
import ViewBatches from './components/Faculty/ViewBatches';
import EvaluateReports from './components/Faculty/EvaluateReports';

import StudentDashboard from './components/Student/Dashboard';
import ViewProject from './components/Student/ViewProject';
import SubmitReport from './components/Student/SubmitReport';
import ViewMarks from './components/Student/ViewMarks';

function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 rounded-full" style={{ borderColor: 'var(--border-color)', borderTopColor: 'var(--primary)' }} /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to={`/${user.role}/dashboard`} replace />;
  return children;
}

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 rounded-full" style={{ borderColor: 'var(--border-color)', borderTopColor: 'var(--primary)' }} /></div>;

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to={`/${user.role}/dashboard`} replace /> : <Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="activity" element={<ActivityTimeline />} />
        <Route path="students" element={<ManageStudents />} />
        <Route path="faculty" element={<ManageFaculty />} />
        <Route path="projects" element={<ManageProjects />} />
        <Route path="groups" element={<ManageGroups />} />
        <Route path="phases" element={<ManagePhases />} />
      </Route>

      <Route path="/faculty" element={<ProtectedRoute allowedRoles={['faculty']}><DashboardLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<FacultyDashboard />} />
        <Route path="batches" element={<ViewBatches />} />
        <Route path="evaluate" element={<EvaluateReports />} />
      </Route>

      <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><DashboardLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="project" element={<ViewProject />} />
        <Route path="submit" element={<SubmitReport />} />
        <Route path="marks" element={<ViewMarks />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Toaster position="top-right" toastOptions={{ duration: 3000, style: { borderRadius: '12px', padding: '12px 16px' } }} />
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
