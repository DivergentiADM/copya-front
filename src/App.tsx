// src/App.tsx
import './index.css';
import 'react-datepicker/dist/react-datepicker.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useUserStore } from './stores/userStore';
import { LandingPage } from './pages/LandingPage';
import { LoginForm } from './components/Auth/LoginForm';
import { RegisterForm } from './components/Auth/RegisterForm';
import { Dashboard } from './pages/Dashboard';
import { SocialAccounts } from './pages/SocialAccounts';
import { ContentIdeasDashboard } from './pages/ContentGenerator';
import { Profile } from './pages/Profile';
import { OnboardingForm } from './pages/OnboardingForm';
import ProtectedLayout from './components/Layout/ProtectedLayout';

const App = () => {
  const { user } = useUserStore();

  // Si el usuario necesita completar onboarding
  if (user && user.needsProfileCompletion) {
    return (
      <Routes>
        <Route path="/onboarding" element={<OnboardingForm />} />
        <Route path="*" element={<Navigate to="/onboarding" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/register" element={<RegisterForm />} />

      {/* Rutas protegidas */}
      {user ? (
        <Route element={<ProtectedLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/social-accounts" element={<SocialAccounts />} />
          <Route path="/content-generator" element={<ContentIdeasDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      ) : (
        <Route path="*" element={<Navigate to="/" replace />} />
      )}
    </Routes>
  );
};

export default App;