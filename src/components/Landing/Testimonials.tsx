import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'María González',
    role: 'Directora de Marketing',
    company: 'TechStart Inc.',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    content: 'Esta plataforma ha revolucionado nuestra estrategia de redes sociales. Hemos visto un aumento del 300% en engagement y ahorramos 15 horas por semana en creación de contenido.',
    rating: 5
  },
  {
    name: 'Carlos Rodríguez',
    role: 'CEO',
    company: 'Digital Dynamics',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    content: 'El contenido generado por IA es increíblemente relevante y atractivo. Nuestros seguidores han crecido un 250% en solo 3 meses. ¡Absolutamente revolucionario!',
    rating: 5
  },
  {
    name: 'Ana Martínez',
    role: 'Gerente de Redes Sociales',
    company: 'Creative Agency Pro',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    content: 'Gestionar múltiples cuentas de clientes nunca había sido tan fácil. Las características de programación y analíticas han optimizado todo nuestro flujo de trabajo.',
    rating: 5
  },
  {
    name: 'David López',
    role: 'Fundador',
    company: 'Local Business Hub',
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    content: 'Como propietario de una pequeña empresa, esta herramienta ha sido invaluable. Puedo mantener una presencia profesional en redes sociales sin contratar un gerente de tiempo completo.',
    rating: 5
  },
  {
    name: 'Laura Fernández',
    role: 'Gerente de Marca',
    company: 'Fashion Forward',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    content: 'La calidad del contenido es excepcional. La voz de nuestra marca se captura perfectamente en cada publicación generada por IA. ¡Altamente recomendado!',
    rating: 5
  },
  {
    name: 'Roberto Silva',
    role: 'Consultor de Marketing',
    company: 'Growth Partners',
    image: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    content: 'Lo uso para todos mis clientes. El ROI es increíble - mejor engagement, más leads y ahorro significativo de tiempo. ¡Una herramienta imprescindible!',
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Amado por
            <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Miles de Empresas
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mira lo que nuestros clientes están diciendo sobre su experiencia con nuestra plataforma.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
            >
              <div className="flex items-center mb-4">
                <Quote className="h-8 w-8 text-purple-500 mb-4" />
              </div>
              
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">
                    {testimonial.role} en {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Únete a Más de 10,000+ Clientes Satisfechos</h3>
            <p className="text-lg mb-6 opacity-90">
              Comienza tu prueba gratuita hoy y descubre por qué las empresas aman nuestra plataforma.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                Comenzar Prueba Gratis
              </button>
              <button className="border border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors">
                Agendar Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};