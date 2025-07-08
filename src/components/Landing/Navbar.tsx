import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, ChevronDown } from 'lucide-react';

interface LandingNavbarProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export const LandingNavbar: React.FC<LandingNavbarProps> = ({ onGetStarted, onLogin }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efecto para cambiar el estilo al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Características', href: '#features' },
    { name: 'Precios', href: '#pricing' },
    { name: 'Testimonios', href: '#testimonials' },
    { name: 'Contacto', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white shadow-md py-0' 
        : 'bg-transparent py-2'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo con animación */}
          <div className="flex-shrink-0 flex items-center">
            <div className="relative">
              <img
                src='/logo.png'
                alt="Logo"
                className={`h-10 w-auto transition-all duration-300 ${
                  scrolled ? 'scale-100' : 'scale-110'
                }`}
              />
              <div className="absolute -bottom-1 -right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-2 py-0.5 rounded-full transform rotate-6">
                PRO
              </div>
            </div>
          
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-purple-600 font-medium transition-colors group relative"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-600 transition-all group-hover:w-full"></span>
              </a>
            ))}
            
            {/* Menú desplegable de recursos */}
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-purple-600 font-medium transition-colors">
                Recursos <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute hidden group-hover:block top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 z-10">
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600">Documentación</a>
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600">Tutoriales</a>
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600">Blog</a>
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600">Soporte</a>
              </div>
            </div>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={onLogin}
              className="text-gray-700 hover:text-purple-600 font-medium transition-colors flex items-center"
            >
              <Sparkles className="h-4 w-4 mr-1 text-yellow-500" />
              Iniciar Sesión
            </button>
            <button
              onClick={onGetStarted}
              className="relative bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105 group overflow-hidden"
            >
              <span className="relative z-10">Comenzar</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-gray-600" />
              ) : (
                <Menu className="h-6 w-6 text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96 py-4 border-t border-gray-200' : 'max-h-0'
        }`}>
          <div className="flex flex-col space-y-4 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-purple-600 font-medium transition-colors px-2 py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            
            {/* Recursos en versión móvil */}
            <div className="pt-2">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider px-2 mb-2">Recursos</h4>
              <div className="flex flex-col space-y-2">
                <a href="#" className="text-gray-700 hover:text-purple-600 px-2 py-1">Documentación</a>
                <a href="#" className="text-gray-700 hover:text-purple-600 px-2 py-1">Tutoriales</a>
                <a href="#" className="text-gray-700 hover:text-purple-600 px-2 py-1">Blog</a>
                <a href="#" className="text-gray-700 hover:text-purple-600 px-2 py-1">Soporte</a>
              </div>
            </div>
            
            <div className="flex flex-col space-y-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => {
                  onLogin();
                  setIsMenuOpen(false);
                }}
                className="text-gray-700 hover:text-purple-600 font-medium transition-colors text-left px-2 py-1 flex items-center"
              >
                <Sparkles className="h-4 w-4 mr-2 text-yellow-500" />
                Iniciar Sesión
              </button>
              <button
                onClick={() => {
                  onGetStarted();
                  setIsMenuOpen(false);
                }}
                className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200 shadow-md"
              >
                Comenzar
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};