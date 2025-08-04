import React, { useState, useEffect } from 'react';
import { Bell, Menu, Search, User, LogOut, Star, CreditCard } from 'lucide-react';
import { useUserStore } from '../../stores/userStore';
import { getRemainingDays } from '../../utils/dateUtils';
import { useNavigate } from 'react-router-dom'; // Importa useNavigate

interface ClientNavbarProps {
  onMenuToggle: () => void;
}

export const ClientNavbar: React.FC<ClientNavbarProps> = ({ onMenuToggle }) => {
  const { user, logout } = useUserStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [remainingDays, setRemainingDays] = useState<number | null>(null);
  const navigate = useNavigate(); // Inicializa useNavigate

  useEffect(() => {
    if (user?.planExpiresAt) {
      setRemainingDays(getRemainingDays(user.planExpiresAt));
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/'); // Redirige al usuario a la página de login
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left section */}
          <div className="flex items-center">
            <button
              onClick={onMenuToggle}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 md:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar contenido..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center space-x-4">
            {/* Plan Info */}
            {user?.plan && (
              <div className="hidden sm:flex items-center space-x-4">
                <div className="flex items-center text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-lg">
                  <CreditCard className="w-4 h-4 mr-2 text-purple-500" />
                  <span>Créditos: {user.limits?.aiGenerations || 0}</span>
                </div>
                {remainingDays !== null && (
                  <div className="flex items-center text-sm text-gray-600 bg-yellow-100 px-3 py-1 rounded-lg">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    <span>Plan Básico: {remainingDays} días restantes</span>
                  </div>
                )}
              </div>
            )}

            {/* Notifications */}
            <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* User profile */}
            <div className="relative">
              <div className="flex items-center space-x-3">
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-medium text-gray-900">
                    {user?.name || 'Usuario'}
                  </div>
                  <div className="text-xs text-gray-500">
                    {user?.businessInfo?.name || 'Sin empresa'}
                  </div>
                </div>
                
                <button 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                </button>
              </div>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Cerrar sesión</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
