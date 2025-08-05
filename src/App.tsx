
import { useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useUserStore } from './stores/userStore';
import { LandingPage } from './pages/LandingPage';
import {OnboardingForm} from './pages/OnboardingForm';
import  AdminDashboard from './pages/Admin/AdminDashboard';
import { Dashboard } from './pages/ClientDashboard/Dashboard';
import { ContentGenerator } from './pages/ClientDashboard/ContentGenerator';
import { ImageGenerator } from './pages/ClientDashboard/ImageGenerator';
import { MisIdeas } from './pages/ClientDashboard/MisIdeas';
import Calendar  from './pages/ClientDashboard/Calendar';
import { SocialAccounts } from './pages/ClientDashboard/SocialAccounts';
import { Profile } from './pages/ClientDashboard/Profile';
import  VideoStorytelling from './pages/ClientDashboard/VideoStorytelling';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailure from './pages/PaymentFailure';
import PaymentPending from './pages/PaymentPending';
import { ClientLayout } from './components/Layout/ClientLayout';
import { AdminLayout } from './components/Layout/AdminLayout';
import { ProtectedRoute } from './components/Layout/ProtectedRoute';
import { LoginForm } from './components/Auth/LoginForm';
import { RegisterForm } from './components/Auth/RegisterForm';
import { useToast } from './components/Toast';
import { Toaster } from 'sonner';
import AgentsPage from '@/pages/AgentPage';
import { MisStorytelling } from './pages/ClientDashboard/MisStoryTelling';


function App() {
  const user = useUserStore((state) => state.user);
  const navigate = useNavigate();
  const { ToastContainer } = useToast();
  
 useEffect(() => {
    if (user) {
      if (user.needsProfileCompletion) {
        navigate('/onboarding');
      }
      
    } 
    
  }, [user, navigate]);
  
  return (
    <>
      <ToastContainer />
       <Toaster
        position="bottom-center"
        richColors 
        closeButton 
        expand={true}
        visibleToasts={3}
      />
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/onboarding" element={<OnboardingForm />} />
        
        {/* Rutas de Pago */}
        <Route path="/payments/success" element={<PaymentSuccess />} />
        <Route path="/payments/failure" element={<PaymentFailure />} />
        <Route path="/payments/pending" element={<PaymentPending />} />
   

        {/* Rutas Protegidas para Clientes */}
        <Route element={<ProtectedRoute allowedRoles={['688400391dce2f85f4ad03a0']} />}>
          <Route path="/dashboard" element={<ClientLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="/dashboard/agentes" element={<AgentsPage />} />
            <Route path="/dashboard/content-generator" element={<ContentGenerator />} />
            <Route path="/dashboard/imagen-generator" element={<ImageGenerator />} />
            <Route path="/dashboard/mis-ideas" element={<MisIdeas />} />
            <Route path="/dashboard/calendar" element={<Calendar />} />
            <Route path="/dashboard/social-accounts" element={<SocialAccounts />} />
            <Route path="/dashboard/scheduled-posts" element={<SocialAccounts />} />
            <Route path="/dashboard/analytics" element={<SocialAccounts />} />
            <Route path="/dashboard/profile" element={<Profile />} />
            <Route path="/dashboard/video-storytelling" element={<VideoStorytelling />} />
             <Route path="/dashboard/mis-storytelling" element={<MisStorytelling />} />
            
            <Route path="/dashboard/settings" element={<VideoStorytelling />} />
          </Route>
        </Route>

        {/* Rutas Protegidas para Administradores */}
        <Route element={<ProtectedRoute allowedRoles={['6883fefd1dce2f85f4ad0380']} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            {/* Aquí se pueden añadir más rutas de administrador */}
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
