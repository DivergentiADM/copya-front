import React, { useState, useEffect } from 'react';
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
  Sparkles,
  Clock,
  Video
} from 'lucide-react';
import { useAgentStore } from '../../stores/agentStore';
import SidebarAgentCard from '../ClientDashboard/SidebarAgentCard';
import AgentDetailsDialog from '../ClientDashboard/AgentDetailsDialog';

interface ClientSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ClientSidebar: React.FC<ClientSidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { agents, selectedAgent, loading, fetchAgents, selectAgent } = useAgentStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    fetchAgents();
  }, [fetchAgents]);

  const handleSelectAgent = async (agentId: string) => {
    await selectAgent(agentId);
    setIsDialogOpen(false);
  };

  const menuSections = [
    {
      title: 'Principal',
      items: [
        { path: '/dashboard', icon: Home, label: 'Dashboard', badge: null },
        { path: '/dashboard/agentes', icon: Sparkles, label: 'Agentes de IA', badge: 'Nuevo' },
        
      ]
    },
    {
      title: 'Contenido',
      items: [
        { path: '/dashboard/imagen-generator', icon: Sparkles, label: 'Generador de imagenes con IA', badge: 'Nuevo' },
        { path: '/dashboard/mis-ideas', icon: Star, label: 'Mis Ideas', badge: null },
        { path: '/dashboard/content-generator', icon: FileText, label: 'Crear Contenido', badge: null },
        { path: '/dashboard/calendar', icon: Calendar, label: 'Calendario', badge: null },
        { path: '/dashboard/scheduled-posts', icon: Clock, label: 'Programados', badge: null },
        { path: '/dashboard/video-storytelling', icon: Video, label: 'Guiones Storytelling', badge: 'Beta' },
        { path: '/dashboard/mis-storytelling', icon: Video, label: 'Mis Guiones Storytelling', badge: 'Beta' },
      ]
    },
    {
      title: 'Redes Sociales',
      items: [
        { path: '/dashboard/social-accounts', icon: Share2, label: 'Mis Cuentas', badge: null },
        { path: '/dashboard/analytics', icon: BarChart2, label: 'Analíticas', badge: null },
      ]
    },
    {
      title: 'Configuración',
      items: [
        { path: '/dashboard/profile', icon: User, label: 'Perfil', badge: null },
        { path: '/dashboard/settings', icon: Settings, label: 'Configuración', badge: null },
      ]
    }
  ];

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

     <aside 
  className={`fixed inset-y-0 left-0 z-40 w-72 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
    isOpen ? 'translate-x-0' : '-translate-x-full'
  } md:translate-x-0 md:static`}
>
  {/* Header del Sidebar */}
  <div className="p-6 border-b border-gray-200 flex flex-col items-center justify-center">
    <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-1.5 mb-2 shadow-md">
      <img 
        src="/logoDahs.jpeg" 
        alt="Logo de Copya" 
        className="h-14 w-14 rounded-xl" 
      />
    </div>
  
  </div>


  
  {/* Menú de Navegación (ejemplo) */}
  <nav className="mt-4 px-4">
    


        {/* Agent Selection */}
        <SidebarAgentCard
          agent={selectedAgent}
          onOpenDialog={() => setIsDialogOpen(true)}
          loading={loading}
        />

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {menuSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-6">
              <h3 className="px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                {section.title}
              </h3>
              <ul className="space-y-1">
                {section.items.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      className={({isActive}) => 
                        `flex items-center justify-between px-6 py-3 text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? 'bg-purple-50 text-purple-700 border-r-2 border-purple-600'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                        }`
                      }
                      onClick={onClose}
                    >
                      <div className="flex items-center">
                        <item.icon className="w-5 h-5 mr-3" />
                        {item.label}
                      </div>
                      {item.badge && (
                        <span className="bg-purple-100 text-purple-700 text-xs font-medium px-2 py-1 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200">
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg p-4 text-white">
            <div className="text-sm font-medium mb-1">Plan Actual</div>
            <div className="text-xs opacity-90">Plan Básico</div>
            <button className="mt-2 text-xs underline hover:no-underline">
              Mejorar Plan →
            </button>
          </div>
        </div>
        </nav>
      </aside>

      {/* Agent Selection Dialog */}
      <AgentDetailsDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        agents={agents}
        selectedAgent={selectedAgent}
        onSelectAgent={handleSelectAgent}
        loading={loading}
      />
    </>
  );
};