import React from 'react';
import { Shield, Database, GraduationCap, Search, CreditCard, Target, Zap, AlertTriangle } from 'lucide-react';

const services = [
  {
    icon: Shield,
    title: 'Auditoría de Seguridad Informática',
    description: 'Evaluación completa de tu infraestructura para identificar vulnerabilidades y fortalecer tu defensa digital.',
    features: ['Análisis de vulnerabilidades', 'Reporte detallado', 'Plan de mitigación']
  },
  {
    icon: Database,
    title: 'Recuperación y Protección de Datos',
    description: 'Servicios especializados en recuperación de información crítica y implementación de sistemas de backup seguros.',
    features: ['Recuperación de datos', 'Backup automático', 'Encriptación avanzada']
  },
  {
    icon: GraduationCap,
    title: 'Capacitación en Ciberseguridad',
    description: 'Programas de formación integral para tu equipo, desde conceptos básicos hasta técnicas avanzadas de defensa.',
    features: ['Cursos personalizados', 'Certificaciones', 'Training hands-on']
  },
  {
    icon: Search,
    title: 'Análisis Forense',
    description: 'Investigación digital profesional para identificar brechas de seguridad y recopilar evidencia digital.',
    features: ['Investigación digital', 'Análisis de malware', 'Cadena de custodia']
  },
  {
    icon: CreditCard,
    title: 'Prevención Contra Carding',
    description: 'Protección especializada contra fraudes con tarjetas de crédito y transacciones financieras digitales.',
    features: ['Detección de fraudes', 'Monitoreo 24/7', 'Sistemas anti-carding']
  },
  {
    icon: Target,
    title: 'Pruebas de Pentesting',
    description: 'Simulación de ataques reales para evaluar la resistencia de tus sistemas ante amenazas cibernéticas.',
    features: ['Ethical hacking', 'Red team testing', 'Reporte ejecutivo']
  },
  {
    icon: Zap,
    title: 'Pruebas contra Ataques DOS',
    description: 'Evaluación de resistencia ante ataques de denegación de servicio y optimización de recursos.',
    features: ['Stress testing', 'Load balancing', 'Optimización de performance']
  },
  {
    icon: AlertTriangle,
    title: 'Pruebas contra Ataques DDOS',
    description: 'Simulación de ataques distribuidos masivos para fortalecer tu infraestructura contra amenazas coordinadas.',
    features: ['Simulación DDoS', 'Mitigation testing', 'CDN optimization']
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-500 to-yellow-300 bg-clip-text text-transparent">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Soluciones integrales de ciberseguridad diseñadas por expertos para proteger tu activo digital más valioso
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-yellow-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/10 group"
              >
                <div className="mb-4">
                  <Icon className="w-12 h-12 text-yellow-500 group-hover:text-yellow-400 transition-colors duration-300" />
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-yellow-500 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-300">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3 group-hover:animate-pulse"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full mt-6 px-4 py-2 bg-transparent border border-yellow-500 text-yellow-500 rounded-lg hover:bg-yellow-500 hover:text-black transition-all duration-300 font-medium">
                  Más Información
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;