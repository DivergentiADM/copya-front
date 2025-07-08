import React from 'react';
import { 
  Brain, 
  Calendar, 
  BarChart3, 
  Users, 
  Zap, 
  Shield,
  Clock,
  TrendingUp,
  MessageSquare
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Creación de Contenido con IA',
    description: 'Genera contenido de alta calidad y atractivo adaptado a la voz de tu marca y preferencias de audiencia usando algoritmos de IA avanzados.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Calendar,
    title: 'Programación Inteligente',
    description: 'Programa automáticamente publicaciones en horarios óptimos para máximo engagement en todas tus plataformas de redes sociales.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: BarChart3,
    title: 'Analíticas Avanzadas',
    description: 'Rastrea métricas de rendimiento, tasas de engagement y crecimiento de audiencia con dashboards de analíticas completos.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Users,
    title: 'Gestión Multi-Plataforma',
    description: 'Gestiona Instagram, Facebook, LinkedIn y más desde un solo dashboard unificado.',
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: Zap,
    title: 'Publicación Instantánea',
    description: 'Publica contenido inmediatamente o programa para más tarde con nuestro sistema de publicación ultrarrápido.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Shield,
    title: 'Seguridad Empresarial',
    description: 'Seguridad de nivel bancario con almacenamiento de datos encriptado y conexiones API seguras para proteger tus cuentas.',
    color: 'from-indigo-500 to-purple-500'
  },
  {
    icon: Clock,
    title: 'Automatización que Ahorra Tiempo',
    description: 'Ahorra horas cada semana con flujos de trabajo automatizados de creación, programación y publicación de contenido.',
    color: 'from-teal-500 to-blue-500'
  },
  {
    icon: TrendingUp,
    title: 'Optimización de Crecimiento',
    description: 'Optimiza tu estrategia de contenido con insights impulsados por IA para maximizar alcance y engagement.',
    color: 'from-pink-500 to-rose-500'
  },
  {
    icon: MessageSquare,
    title: 'Personalización de Contenido',
    description: 'Crea contenido personalizado que resuene con tu audiencia específica e industria.',
    color: 'from-violet-500 to-purple-500'
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Todo lo que Necesitas para
            <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Dominar las Redes Sociales
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nuestra plataforma integral proporciona todas las herramientas y características que necesitas para crear, programar y optimizar tu presencia en redes sociales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">¿Listo para Transformar tu Estrategia de Redes Sociales?</h3>
            <p className="text-lg mb-6 opacity-90">
              Únete a miles de empresas que ya usan nuestra plataforma para hacer crecer su presencia online.
            </p>
            <button className="bg-white text-purple-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              Comenzar Prueba Gratis
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};