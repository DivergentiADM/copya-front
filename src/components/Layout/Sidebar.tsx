// src/components/Layout/Sidebar.tsx
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Home, 
  Share2, 
  FileText, 
  User,
  Settings,
  Calendar,
  BarChart2,
  Star,
  Users,
  Bot,
  Image
} from 'react-feather';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  
  // Determinar el tab activo basado en la ruta
  const activeTab = location.pathname.split('/')[1] || 'dashboard';

  const menuItems = [
    { path: '/dashboard', icon: <Home size={20} />, label: 'Dashboard' },
    { path: '/social-accounts', icon: <Share2 size={20} />, label: 'Redes Sociales' },
    { path: '/content-generator', icon: <FileText size={20} />, label: 'Generador de Contenido' },
    { path: '/image-generator', icon: <Image size={20} />, label: 'Generador de Imágenes IA' },
    { path: '/mis-ideas', icon: <Star size={20} />, label: 'Mis IIdeas de Contenido' },
    { path: '/calendar', icon: <Calendar size={20} />, label: 'Calendario' },
    { path: '/analytics', icon: <BarChart2 size={20} />, label: 'Analíticas' },
    { path: '/agents', icon: <Bot size={20} />, label: 'Agentes IA' },
    { path: '/profile', icon: <User size={20} />, label: 'Perfil' },
    { path: '/settings', icon: <Settings size={20} />, label: 'Configuración' },
  ];

  return (
    <aside 
      className={`fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0 md:static`}
    >
      <div className="p-4 border-b">
        <div className="text-xl font-bold text-purple-700">ContentBold</div>
      </div>
      
      <nav className="mt-5">
        <ul className="space-y-2 px-4">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({isActive}) => 
                  `flex items-center p-3 rounded-lg transition-colors ${
                    isActive || activeTab === item.path.split('/')[1]
                      ? 'bg-purple-100 text-purple-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};