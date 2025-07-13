import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LandingNavbar } from '../components/Landing/Navbar';
import { Hero } from '../components/Landing/Hero';
import { Features } from '../components/Landing/Features';
import { Pricing } from '../components/Landing/Pricing';
import { Testimonials } from '../components/Landing/Testimonials';
import { Footer } from '../components/Landing/Footer';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/register');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen">
      <LandingNavbar onLogin={handleLogin} />
      
      <main>
        <Hero onGetStarted={handleGetStarted} />
        
        <section id="features">
          <Features />
        </section>
        
        <section id="pricing">
          <Pricing onGetStarted={handleGetStarted} />
        </section>
        
        <section id="testimonials">
          <Testimonials />
        </section>
      </main>
      
      <Footer onGetStarted={handleGetStarted} />
    </div>
  );
};