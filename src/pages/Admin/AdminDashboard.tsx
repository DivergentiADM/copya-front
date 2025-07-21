import React from 'react';
import { 
  Users, 
  FileText, 
  DollarSign, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Globe,
  Database,
  MessageSquare
} from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change: string;
  icon: React.ElementType;
  color: string;
  trend?: 'up' | 'down' | 'neutral';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon: Icon, color, trend = 'up' }) => (
  <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-white mt-1">{value}</p>
        <p className={`text-sm mt-2 ${trend === 'up' ? 'text-green-400' : trend === 'down' ? 'text-red-400' : 'text-gray-400'}`}>
          {change}
        </p>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
    </div>
  </div>
);

interface RecentActivityProps {
  type: 'user' | 'content' | 'system' | 'warning';
  message: string;
  time: string;
  user?: string;
}

const RecentActivity: React.FC<RecentActivityProps> = ({ type, message, time, user }) => {
  const getIcon = () => {
    switch (type) {
      case 'user': return <Users className="w-4 h-4" />;
      case 'content': return <FileText className="w-4 h-4" />;
      case 'system': return <Activity className="w-4 h-4" />;
      case 'warning': return <AlertTriangle className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getColor = () => {
    switch (type) {
      case 'user': return 'text-blue-400';
      case 'content': return 'text-green-400';
      case 'system': return 'text-gray-400';
      case 'warning': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="flex items-start space-x-3 p-4 hover:bg-gray-800 rounded-lg transition-colors">
      <div className={`p-2 rounded-full bg-gray-700 ${getColor()}`}>
        {getIcon()}
      </div>
      <div className="flex-1">
        <p className="text-sm text-gray-300">{message}</p>
        {user && <p className="text-xs text-gray-500 mt-1">por {user}</p>}
        <p className="text-xs text-gray-500">{time}</p>
      </div>
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  const stats: StatCardProps[] = [
    { title: 'Usuarios Totales', value: '1,247', change: '+12% este mes', icon: Users, color: 'bg-blue-600', trend: 'up' },
    { title: 'Usuarios Activos', value: '892', change: '+8% esta semana', icon: CheckCircle, color: 'bg-green-600', trend: 'up' },
    { title: 'Ideas de Contenido', value: '3,421', change: '+156 hoy', icon: FileText, color: 'bg-purple-600', trend: 'up' },
    { title: 'Ingresos Mensuales', value: '$12,847', change: '+23% vs mes anterior', icon: DollarSign, color: 'bg-yellow-600', trend: 'up' },
    { title: 'Publicaciones Programadas', value: '847', change: '+45 esta semana', icon: Clock, color: 'bg-indigo-600', trend: 'up' },
    { title: 'Uso de AI', value: '2,156', change: 'créditos consumidos', icon: Zap, color: 'bg-red-600', trend: 'neutral' },
  ];

  const recentActivities: RecentActivityProps[] = [
    { type: 'user', message: 'Nuevo usuario registrado', time: 'hace 5 minutos', user: 'Carlos Rodriguez' },
    { type: 'content', message: 'Contenido generado exitosamente', time: 'hace 10 minutos', user: 'María González' },
    { type: 'system', message: 'Actualización del sistema completada', time: 'hace 30 minutos' },
    { type: 'warning', message: 'Límite de API alcanzado', time: 'hace 1 hora' },
    { type: 'user', message: 'Usuario actualizó su plan', time: 'hace 2 horas', user: 'Ana Martinez' },
  ];

  const systemStatus = [
    { service: 'Base de Datos', status: 'Operativo', uptime: '99.9%', icon: Database },
    { service: 'API de OpenAI', status: 'Operativo', uptime: '98.7%', icon: Zap },
    { service: 'Servidor Web', status: 'Operativo', uptime: '99.8%', icon: Globe },
    { service: 'Cola de Mensajes', status: 'Operativo', uptime: '99.5%', icon: MessageSquare },
  ];

  return (
    <div className="space-y-6 bg-gray-900 min-h-screen p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Panel de Administración</h1>
          <p className="text-gray-400 mt-1">Visión general de la plataforma ContentBold</p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
            Generar Reporte
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors">
            Actualizar Datos
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-gray-800 rounded-lg border border-gray-700">
          <div className="p-6 border-b border-gray-700">
            <h2 className="text-xl font-semibold text-white">Actividad Reciente</h2>
            <p className="text-sm text-gray-400 mt-1">Últimas acciones en la plataforma</p>
          </div>
          <div className="divide-y divide-gray-700">
            {recentActivities.map((activity, index) => (
              <RecentActivity key={index} {...activity} />
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          <div className="p-6 border-b border-gray-700">
            <h2 className="text-xl font-semibold text-white">Estado del Sistema</h2>
            <p className="text-sm text-gray-400 mt-1">Servicios críticos</p>
          </div>
          <div className="p-6 space-y-4">
            {systemStatus.map((service, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gray-700 rounded-lg">
                    <service.icon className="w-4 h-4 text-green-400" />
                  </div>
                  <div className="text-sm text-gray-300">{service.service}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-green-400">{service.status}</div>
                  <div className="text-xs text-gray-500">{service.uptime}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Acciones Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg transition-colors text-sm">
            Nuevo Usuario
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg transition-colors text-sm">
            Verificar Contenido
          </button>
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg transition-colors text-sm">
            Gestionar Suscripciones
          </button>
          <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-3 rounded-lg transition-colors text-sm">
            Ver Logs
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard ;