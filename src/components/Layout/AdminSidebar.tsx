import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  BarChart3,
  Shield,
  Database,
  Activity,
  MessageSquare,
  CreditCard,
  Zap,
  Globe,
  Monitor,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  const adminSections = [
    {
      title: 'Dashboard',
      items: [
        { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Resumen General', badge: null },
        { path: '/admin/analytics', icon: BarChart3, label: 'Analíticas', badge: null },
        { path: '/admin/system-health', icon: Activity, label: 'Salud del Sistema', badge: null },
      ]
    },
    {
      title: 'Gestión de Usuarios',
      items: [
        { path: '/admin/users', icon: Users, label: 'Todos los Usuarios', badge: null },
        { path: '/admin/active-users', icon: CheckCircle, label: 'Usuarios Activos', badge: null },
        { path: '/admin/subscriptions', icon: CreditCard, label: 'Suscripciones', badge: null },
        { path: '/admin/pending-verification', icon: AlertTriangle, label: 'Pendientes', badge: '3' },
      ]
    },
    {
      title: 'Contenido y AI',
      items: [
        { path: '/admin/content-ideas', icon: FileText, label: 'Ideas de Contenido', badge: null },
        { path: '/admin/ai-usage', icon: Zap, label: 'Uso de IA', badge: null },
        { path: '/admin/content-moderation', icon: Shield, label: 'Moderación', badge: null },
        { path: '/admin/feedback', icon: MessageSquare, label: 'Feedback', badge: '12' },
      ]
    },
    {
      title: 'Sistema',
      items: [
        { path: '/admin/database', icon: Database, label: 'Base de Datos', badge: null },
        { path: '/admin/integrations', icon: Globe, label: 'Integraciones', badge: null },
        { path: '/admin/monitoring', icon: Monitor, label: 'Monitoreo', badge: null },
        { path: '/admin/system-settings', icon: Settings, label: 'Configuración', badge: null },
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
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside 
        className={`fixed inset-y-0 left-0 z-40 w-80 bg-gray-900 shadow-xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:static`}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-yellow-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div>
              <div className="text-xl font-bold text-white">Admin Panel</div>
              <div className="text-xs text-gray-400">ContentBold Platform</div>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="p-4 border-b border-gray-800">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-800 rounded-lg p-3">
              <div className="text-xs text-gray-400">Usuarios</div>
              <div className="text-lg font-bold text-white">1,247</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-3">
              <div className="text-xs text-gray-400">Activo</div>
              <div className="text-lg font-bold text-green-400">892</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {adminSections.map((section, sectionIndex) => (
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
                            ? 'bg-red-600 text-white border-r-2 border-red-400'
                            : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                        }`
                      }
                      onClick={onClose}
                    >
                      <div className="flex items-center">
                        <item.icon className="w-5 h-5 mr-3" />
                        {item.label}
                      </div>
                      {item.badge && (
                        <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full">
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

        {/* Quick Actions */}
        <div className="p-4 border-t border-gray-800">
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="text-sm font-medium text-white mb-2">Acciones Rápidas</div>
            <div className="space-y-2">
              <button className="w-full text-left text-sm text-gray-300 hover:text-white py-1">
                Nuevo Usuario
              </button>
              <button className="w-full text-left text-sm text-gray-300 hover:text-white py-1">
                Generar Reporte
              </button>
              <button className="w-full text-left text-sm text-gray-300 hover:text-white py-1">
                Ver Logs
              </button>
            </div>
          </div>
        </div>

        {/* Admin Profile */}
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">SA</span>
            </div>
            <div>
              <div className="text-sm font-medium text-white">Super Admin</div>
              <div className="text-xs text-gray-400">admin@contentbold.com</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};