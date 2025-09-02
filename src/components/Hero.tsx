import React, { useState, useEffect } from 'react';
import { ChevronDown, Lock, Eye, Zap } from 'lucide-react';

const Hero = () => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const texts = [
    'Penetration Testing',
    'Security Audits',
    'Data Protection',
    'Cyber Defense'
  ];

  useEffect(() => {
    const timeout = setTimeout(() => {
      const current = texts[currentIndex];
      
      if (!isDeleting) {
        setCurrentText(current.substring(0, currentText.length + 1));
        
        if (currentText === current) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentText(current.substring(0, currentText.length - 1));
        
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, currentIndex, isDeleting, texts]);

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen relative bg-black flex items-center justify-center overflow-hidden">
      {/* Matrix-like background effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 via-transparent to-transparent"></div>
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-px bg-yellow-500/30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              height: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center space-x-6 mb-8">
            <Lock className="w-12 h-12 text-yellow-500 animate-pulse" />
            <Eye className="w-12 h-12 text-yellow-400 animate-pulse" style={{ animationDelay: '0.5s' }} />
            <Zap className="w-12 h-12 text-yellow-300 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-yellow-500 to-white bg-clip-text text-transparent">
            CYBER SECURITY
          </h1>
          
          <div className="mb-8 h-16 flex items-center justify-center">
            <span className="text-2xl md:text-3xl font-mono text-yellow-500">
              {'>'} {currentText}
              <span className="animate-pulse">|</span>
            </span>
          </div>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Protege tu infraestructura digital con nuestros servicios de seguridad informática de élite. 
            Especialistas en penetration testing, auditorías y defensa cibernética.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <button 
              onClick={scrollToServices}
              className="px-8 py-4 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-yellow-500/25"
            >
              Explorar Servicios
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border-2 border-yellow-500 text-yellow-500 font-bold rounded-lg hover:bg-yellow-500 hover:text-black transition-all duration-300"
            >
              Contactar Ahora
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-yellow-500 cursor-pointer" onClick={scrollToServices} />
        </div>
      </div>
    </section>
  );
};

export default Hero;