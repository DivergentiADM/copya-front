import React from 'react';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Básico',
    price: '$29',
    period: '/mes',
    description: 'Perfecto para pequeñas empresas y emprendedores',
    features: [
      'Hasta 3 cuentas de redes sociales',
      '50 publicaciones generadas por IA al mes',
      'Programación básica',
      'Analíticas estándar',
      'Soporte por email'
    ],
    popular: false,
    color: 'from-gray-500 to-gray-600'
  },
  {
    name: 'Profesional',
    price: '$79',
    period: '/mes',
    description: 'Ideal para empresas en crecimiento y agencias',
    features: [
      'Hasta 10 cuentas de redes sociales',
      '200 publicaciones generadas por IA al mes',
      'Programación avanzada',
      'Analíticas detalladas',
      'Soporte prioritario',
      'Colaboración en equipo',
      'Marca personalizada'
    ],
    popular: true,
    color: 'from-purple-500 to-blue-500'
  },
  {
    name: 'Empresarial',
    price: '$199',
    period: '/mes',
    description: 'Para grandes organizaciones con necesidades avanzadas',
    features: [
      'Cuentas de redes sociales ilimitadas',
      'Publicaciones generadas por IA ilimitadas',
      'Automatización avanzada',
      'Analíticas personalizadas',
      'Soporte telefónico 24/7',
      'Características avanzadas de equipo',
      'Solución de marca blanca',
      'Acceso a API',
      'Integraciones personalizadas'
    ],
    popular: false,
    color: 'from-emerald-500 to-teal-500'
  }
];

interface PricingProps {
  onGetStarted: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onGetStarted }) => {
  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Precios Simples y
            <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Transparentes
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Elige el plan perfecto para tu negocio. Todos los planes incluyen una prueba gratuita de 14 días sin tarjeta de crédito requerida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                plan.popular ? 'ring-4 ring-purple-500 ring-opacity-50' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Star className="h-4 w-4" />
                    <span>Más Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-xl text-gray-500 ml-1">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <div className={`w-5 h-5 bg-gradient-to-r ${plan.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                      <Check className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={onGetStarted}
                className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transform hover:scale-105'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                Comenzar Prueba Gratis
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Todos los planes incluyen una prueba gratuita de 14 días. No se requiere tarjeta de crédito.
          </p>
          <div className="flex flex-wrap justify-center items-center space-x-8 text-sm text-gray-500">
            <span>✓ Cancela en cualquier momento</span>
            <span>✓ Sin tarifas de configuración</span>
            <span>✓ Soporte 24/7</span>
            <span>✓ Garantía de devolución</span>
          </div>
        </div>
      </div>
    </section>
  );
};