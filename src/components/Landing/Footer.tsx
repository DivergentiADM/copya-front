import React from 'react';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin,
  Sparkles
} from 'lucide-react';

const footerLinks = {
  product: [
    { name: 'Características', href: '#features' },
    { name: 'Precios', href: '#pricing' },
    { name: 'API', href: '#api' },
    { name: 'Integraciones', href: '#integrations' }
  ],
  company: [
    { name: 'Acerca de', href: '#about' },
    { name: 'Carreras', href: '#careers' },
    { name: 'Blog', href: '#blog' },
    { name: 'Prensa', href: '#press' }
  ],
  support: [
    { name: 'Centro de Ayuda', href: '#help' },
    { name: 'Documentación', href: '#docs' },
    { name: 'Contáctanos', href: '#contact' },
    { name: 'Estado', href: '#status' }
  ],
  legal: [
    { name: 'Política de Privacidad', href: '#privacy' },
    { name: 'Términos de Servicio', href: '#terms' },
    { name: 'Política de Cookies', href: '#cookies' },
    { name: 'GDPR', href: '#gdpr' }
  ]
};

interface FooterProps {
  onGetStarted?: () => void; // Prop opcional para el botón
}

export const Footer: React.FC<FooterProps> = ({ onGetStarted }) => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">ContentIA</h3>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              La plataforma definitiva de automatización de redes sociales impulsada por IA. Crea, programa y optimiza tu contenido en todas las plataformas.
            </p>
            
            {/* Botón "Comenzar Gratis" si existe la prop */}
            {onGetStarted && (
              <button
                onClick={onGetStarted}
                className="group bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium mb-6 hover:from-purple-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-[1.02] flex items-center"
              >
                <span className="mr-2">Comenzar Gratis</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </button>
            )}
            
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links sections */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Producto</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Soporte</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact info */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-purple-500" />
              <span className="text-gray-400">soporte@contentia.com</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-purple-500" />
              <span className="text-gray-400">+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-purple-500" />
              <span className="text-gray-400">Madrid, España</span>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 ContentIA. Todos los derechos reservados.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span className="text-gray-400 text-sm">Hecho con ❤️ para creadores</span>
          </div>
        </div>
      </div>
    </footer>
  );
};