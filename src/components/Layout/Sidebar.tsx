import React from 'react';
import { 
  Home, 
  Share2, 
  Lightbulb, 
  Calendar, 
  BarChart3, 
  User, 
  X 
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { id: 'dashboard', name: 'Panel Principal', icon: Home },
  { id: 'social', name: 'Cuentas Sociales', icon: Share2 },
  { id: 'content', name: 'Ideas de Contenido', icon: Lightbulb },
  { id: 'scheduler', name: 'Programador', icon: Calendar },
  { id: 'analytics', name: 'Analíticas', icon: BarChart3 },
  { id: 'profile', name: 'Perfil', icon: User },
];

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  onTabChange, 
  isOpen, 
  onClose 
}) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed md:relative inset-y-0 left-0 z-50 w-64 bg-white/90 backdrop-blur-md border-r border-gray-200
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Mobile close button */}
          <div className="flex items-center justify-between p-4 md:hidden">
            <span className="text-lg font-semibold">Menú</span>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  onClose();
                }}
                className={`
                  w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200
                  ${activeTab === item.id 
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg' 
                    : 'text-gray-700 hover:bg-gray-100 hover:text-purple-600'
                  }
                `}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
              </button>
            ))}
          </nav>
          
          <div className="p-4 border-t border-gray-200">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg p-4 text-white">
              <p className="text-sm font-medium">Actualizar a Pro</p>
              <p className="text-xs opacity-90 mt-1">Obtén generación ilimitada de contenido IA</p>
              <button className="mt-3 bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-md text-xs font-medium transition-colors">
                Saber Más
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};