import React, { useEffect, useState } from 'react';
import { ChevronDown, Download } from 'lucide-react';

const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const roles = ['Full Stack Developer', 'Data Analyst', 'ML Enthusiast', 'Problem Solver'];
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center gradient-bg overflow-hidden">
      {/* Animated Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)`,
        }}
      />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-4 h-4 bg-blue-500 rounded-full floating opacity-60" />
      <div className="absolute top-40 right-32 w-6 h-6 bg-purple-500 rounded-full floating opacity-40" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-32 left-32 w-5 h-5 bg-blue-400 rounded-full floating opacity-50" style={{ animationDelay: '4s' }} />

      <div className="container mx-auto px-6 text-center z-10">
        <div className="fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow">
            <span className="gradient-text">Chandaka Datta</span>
            <br />
            <span className="text-white">Avinash</span>
          </h1>
          
          <div className="text-xl md:text-2xl text-gray-300 mb-8 h-8 fade-in-delay">
            <span className="gradient-text font-semibold">
              {roles[currentRole]}
            </span>
          </div>
          
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto fade-in-delay">
            Passionate Computer Science Engineering student with expertise in full-stack development, 
            data analysis, and machine learning. Dedicated to solving complex problems through innovative technology solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in-delay">
            <a 
              href="#contact"
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover-scale pulse-glow"
            >
              Get In Touch
            </a>
            <a 
              href="#projects"
              className="glass-card px-8 py-4 rounded-lg font-semibold hover-scale flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              View Projects
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-6 w-6 text-gray-400" />
      </div>
    </section>
  );
};

export default Hero;