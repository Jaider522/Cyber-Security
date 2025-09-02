import React from 'react';
import { Shield, Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="w-8 h-8 text-yellow-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-500 to-yellow-300 bg-clip-text text-transparent">
                Cyber Security
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Protegiendo el futuro digital de tu organización con soluciones de ciberseguridad de vanguardia.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Servicios</h4>
            <ul className="space-y-3">
              {[
                'Auditoría de Seguridad',
                'Recuperación de Datos',
                'Capacitación',
                'Análisis Forense',
                'Pentesting',
                'Prevención DDoS'
              ].map((service, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection('services')}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-300"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Navegación</h4>
            <ul className="space-y-3">
              {[
                { name: 'Inicio', id: 'hero' },
                { name: 'Servicios', id: 'services' },
                { name: 'Nosotros', id: 'about' },
                { name: 'Contacto', id: 'contact' }
              ].map((item, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(item.id)}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-300"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contacto Directo</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-yellow-500" />
                <a href="mailto:security@cybersec.com" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                  security@cybersec.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-yellow-500" />
                <a href="tel:+34900123456" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                  +34 900 123 456
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-yellow-500" />
                <span className="text-gray-400">Madrid, España</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <p className="text-yellow-500 text-sm font-medium">
                🚨 Emergencias 24/7
              </p>
              <p className="text-gray-300 text-sm">
                Respuesta inmediata ante incidentes críticos
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Cyber Security. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300 text-sm">
                Política de Privacidad
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300 text-sm">
                Términos de Servicio
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300 text-sm">
                Certificaciones
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;