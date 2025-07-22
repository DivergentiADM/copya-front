import { useUserStore } from './stores/userStore';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { LoginForm } from './components/Auth/LoginForm';
import { RegisterForm } from './components/Auth/RegisterForm';
import { Dashboard } from './pages/ClientDashboard/Dashboard';
import { SocialAccounts } from './pages/ClientDashboard/SocialAccounts';
import { ContentGenerator } from './pages/ClientDashboard/ContentGenerator';
import { ImageGenerator } from './pages/ClientDashboard/ImageGenerator';
import { Profile } from './pages/ClientDashboard/Profile';
import { OnboardingForm } from './pages/OnboardingForm';
import { ClientLayout } from './components/Layout/ClientLayout';
import { AdminLayout } from './components/Layout/AdminLayout';
import AdminDashboard from './pages/Admin/AdminDashboard';
import { CalendarDashboard } from './pages/ClientDashboard/Calendar';
import { MisIdeas } from './pages/ClientDashboard/MisIdeas';
import  VideoStorytelling  from './pages/ClientDashboard/VideoStorytelling';

function App() {
  const { user } = useUserStore();

  // Handle onboarding flow
  if (user && user.needsProfileCompletion) {
    return (
      <Routes>
        <Route path="/onboarding" element={<OnboardingForm />} />
        <Route path="/login" element={<Navigate to="/onboarding" replace />} />
        <Route path="/register" element={<Navigate to="/onboarding" replace />} />
        <Route path="*" element={<Navigate to="/onboarding" replace />} />
      </Routes>
    );
  }

  return (
 
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />

        {/* Admin routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<div>Página de Usuarios - Próximamente</div>} />
          <Route path="content-ideas" element={<div>Página de Gestión de Contenido - Próximamente</div>} />
          <Route path="analytics" element={<div>Página de Analíticas - Próximamente</div>} />
          <Route path="subscriptions" element={<div>Página de Suscripciones - Próximamente</div>} />
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Route>

        {/* Client routes */}
        <Route element={<ClientLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/social-accounts" element={<SocialAccounts />} />
          <Route path="/content-generator" element={<ContentGenerator />} />
          <Route path="/image-generator" element={<ImageGenerator />} />
          <Route path="/video-storytelling" element={<VideoStorytelling />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/calendar" element={<CalendarDashboard />} />
          <Route path="/mis-ideas" element={<MisIdeas />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
  );
}

export default App;