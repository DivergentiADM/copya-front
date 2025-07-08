import React from 'react';
import { LandingNavbar } from '../components/Landing/Navbar';
import { Hero } from '../components/Landing/Hero';
import { Features } from '../components/Landing/Features';
import { Pricing } from '../components/Landing/Pricing';
import { Testimonials } from '../components/Landing/Testimonials';
import { Footer } from '../components/Landing/Footer';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onLogin }) => {
  return (
    <div className="min-h-screen">
      <LandingNavbar onGetStarted={onGetStarted} onLogin={onLogin} />
      
      <main>
        <Hero onGetStarted={onGetStarted} />
        
        <section id="features" >
          <Features />
        </section>
        
        <section id="pricing">
          <Pricing onGetStarted={onGetStarted} />
        </section>
        
        <section id="testimonials">
          <Testimonials />
        </section>
      </main>
      
      <Footer />
    </div>
  );
};