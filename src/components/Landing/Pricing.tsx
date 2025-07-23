import React from 'react';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Básico',
    price: '$30',
    period: 'USD/mes',
    description: 'Perfecto para emprendedores y pequeños negocios',
    features: [
      '1 buyer persona personalizado',
      '1 agente genérico + prueba especializado',
      '1.000 créditos/mes (~330 ideas)',
      '3 ideas + 3 imágenes por input',
      '1 modelo IA a elegir',
      '3 guiones storytelling',
      'Soporte IA: 10 consultas/día',
      'Webinar mensual'
    ],
    popular: false,
    color: 'from-gray-500 to-gray-600'
  },
  {
    name: 'Professional',
    price: '$60',
    period: 'USD/mes',
    description: 'Ideal para empresas en crecimiento y agencias',
    features: [
      '3 buyer personas diferentes',
      'Todos los agentes especializados',
      '2.500 créditos/mes (~830 ideas)',
      'Variaciones avanzadas por idea',
      '2 modelos IA simultáneos',
      '8 guiones storytelling',
      'Soporte IA: 20 consultas/día',
      'Webinars semanales + lives YouTube',
      'Programación automática'
    ],
    popular: true,
    color: 'from-purple-500 to-blue-500'
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: 'USD/mes',
    description: 'Para grandes organizaciones con necesidades avanzadas',
    features: [
      '5 buyer personas segmentadas',
      'Todos los agentes + CAG personalizado',
      '5.000+ créditos/mes',
      'Publicación diferenciada por red social',
      'Todos los modelos IA disponibles',
      '18 guiones storytelling',
      'Soporte IA: 50 consultas/día',
      'Onboarding 1:1 personalizado',
      'Equipos ilimitados + roles',
      'Reportes exportables por segmentos'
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
                <p className="text-sm text-gray-500 mt-1">Facturación mensual en dólares</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <div className={`w-5 h-5 bg-gradient-to-r ${plan.color} rounded-full flex items-center justify-center flex-shrink-0 mt-1`}>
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
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <span className="flex items-center">
              <Check className="h-4 w-4 text-green-500 mr-1" /> Cancela en cualquier momento
            </span>
            <span className="flex items-center">
              <Check className="h-4 w-4 text-green-500 mr-1" /> Sin tarifas de configuración
            </span>
            <span className="flex items-center">
              <Check className="h-4 w-4 text-green-500 mr-1" /> Soporte 24/7
            </span>
            <span className="flex items-center">
              <Check className="h-4 w-4 text-green-500 mr-1" /> Garantía de devolución
            </span>
          </div>
          
          {/* Nota adicional sobre moneda */}
          <div className="mt-6 bg-indigo-50 rounded-lg py-3 px-4 inline-block">
            <p className="text-indigo-700 font-medium">
              💡 Todos los precios están expresados en dólares americanos (USD)
            </p>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-2xl p-6 shadow-md max-w-4xl mx-auto">
          <h3 className="text-xl font-bold text-center mb-4">Funcionalidades base incluidas en todos los planes:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              <span>Personalización fundamental con tono de marca</span>
            </div>
            <div className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              <span>3 ideas únicas + 3 imágenes por input</span>
            </div>
            <div className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              <span>Vista previa formato 9:16 optimizado</span>
            </div>
            <div className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              <span>10 hashtags automáticos por publicación</span>
            </div>
            <div className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              <span>Función "Guardar Ideas" para biblioteca</span>
            </div>
            <div className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              <span>Integración con calendario</span>
            </div>
            <div className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              <span>7 días gratis sin tarjeta de crédito</span>
            </div>
            <div className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              <span>Garantía de satisfacción 30 días</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};