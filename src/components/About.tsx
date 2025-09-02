import React from 'react';
import { Users, Award, Clock, Globe } from 'lucide-react';

const stats = [
  { icon: Users, value: '500+', label: 'Clientes Protegidos' },
  { icon: Award, value: '15+', label: 'Años de Experiencia' },
  { icon: Clock, value: '24/7', label: 'Monitoreo Continuo' },
  { icon: Globe, value: '99.9%', label: 'Uptime Garantizado' }
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-500 to-yellow-300 bg-clip-text text-transparent">
              Expertos en Seguridad Digital
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Somos un equipo de profesionales especializados en ciberseguridad con más de 15 años de experiencia 
              protegiendo organizaciones contra las amenazas digitales más sofisticadas del mundo.
            </p>
            <p className="text-lg text-gray-400 mb-8">
              Nuestro enfoque combina técnicas de hacking ético, análisis forense avanzado y las mejores prácticas 
              de la industria para ofrecerte una protección integral y confiable.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-yellow-500/20 border border-yellow-500/50 rounded-full text-yellow-500 text-sm font-medium">
                CEH Certified
              </span>
              <span className="px-4 py-2 bg-yellow-500/20 border border-yellow-500/50 rounded-full text-yellow-500 text-sm font-medium">
                CISSP
              </span>
              <span className="px-4 py-2 bg-yellow-500/20 border border-yellow-500/50 rounded-full text-yellow-500 text-sm font-medium">
                OSCP
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 text-center hover:border-yellow-500/50 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <Icon className="w-8 h-8 text-yellow-500 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12 text-yellow-500">Testimonios de Clientes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Carlos Martinez",
                role: "CTO, TechCorp",
                text: "Su auditoría de seguridad identificó vulnerabilidades críticas que podrían haber comprometido toda nuestra operación. Profesionalismo excepcional."
              },
              {
                name: "Ana Rodriguez",
                role: "CISO, FinanceSecure",
                text: "El pentesting reveló fallas que nuestro equipo interno no había detectado. Su metodología es rigurosa y sus reportes muy detallados."
              },
              {
                name: "Miguel Santos",
                role: "Director IT, DataFlow",
                text: "Gracias a su capacitación, nuestro equipo ahora maneja incidentes de seguridad con confianza. Inversión que definitivamente valió la pena."
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 hover:border-yellow-500/30 transition-all duration-300"
              >
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t border-gray-800 pt-4">
                  <div className="font-semibold text-yellow-500">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;