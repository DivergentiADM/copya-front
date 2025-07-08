import React from 'react';
import { User, Settings, LogOut, Bell, Menu } from 'lucide-react';
import { useUserStore } from '../../stores/userStore';

interface NavbarProps {
  onMenuToggle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onMenuToggle }) => {
  const { user, logout } = useUserStore();

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Sección Izquierda */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onMenuToggle}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Alternar menú"
            >
              <Menu className="h-6 w-6 text-gray-600" />
            </button>
            
            <div className="flex-shrink-0">
              <img
                src='/logo.png'
                alt="Logo"
                className='h-12 w-20 rounded-lg object-contain'
              />
            </div>
          </div>

          {/* Sección Derecha */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Notificaciones */}
            <button 
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative"
              aria-label="Notificaciones"
            >
              <Bell className="h-5 w-5 text-gray-600" />
              <span className="absolute top-0 right-0 h-3 w-3 bg-red-500 rounded-full border border-white"></span>
            </button>
            
            {/* Perfil de Usuario */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex-shrink-0 flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="hidden sm:block truncate max-w-[160px]">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.name || 'Usuario'}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {user?.businessInfo?.name || 'Empresa'}
                </p>
              </div>
            </div>
            
            {/* Separador visual */}
            <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>
            
            {/* Acciones */}
            <div className="flex items-center">
              <button 
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Configuración"
              >
                <Settings className="h-5 w-5 text-gray-600" />
              </button>
              <button 
                onClick={logout}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Cerrar sesión"
              >
                <LogOut className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};