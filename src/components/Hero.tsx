import React from 'react';
import { motion } from 'framer-motion';
import { BorderBeam } from './lightswind/border-beam';
import { useTheme } from '../contexts/ThemeContext';
import profileImage from '../assets/KNT Profile.jpg';
import OrbitCard from './lightswind/orbit-card';

const Hero: React.FC = () => {
  const { darkMode } = useTheme();

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      {/* Background with BorderBeam */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-background"></div>
        <BorderBeam 
          className="absolute inset-0"
          size={200}
          duration={12}
          delay={0}
          colorFrom={darkMode ? "#10B981" : "#059669"}
          colorTo={darkMode ? "#34D399" : "#10B981"}
          borderThickness={2}
          opacity={0.3}
          glowIntensity={0.5}
          beamBorderRadius={0}
          reverse={false}
          initialOffset={0}
          speedMultiplier={1}
        />
      </div>
      
      <div className="container mx-auto px-4 py-20 relative z-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Khant Nyar Thwin
            </motion.h1>
            
            <motion.h2
              className="text-xl md:text-2xl text-text-light mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Frontend Developer & UX/UI Designer
            </motion.h2>
            
            <motion.p
              className="text-lg text-text-light mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              I create responsive web applications with modern technologies. Skilled in React, JavaScript, and Tailwind CSS with a focus on user experience and clean code.
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <button 
                className="px-8 py-3 bg-primary cursor-pointer text-white font-medium rounded-lg hover:bg-primary-light transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-transform duration-300"
                onClick={() => {
                  const projectsSection = document.getElementById('projects');
                  if (projectsSection) {
                    projectsSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                View Projects
              </button>
              <button 
                className="px-8 py-3 cursor-pointer bg-transparent border-2 border-primary text-primary font-medium rounded-lg hover:bg-white hover:bg-opacity-10 transition-all"
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Contact Me
              </button>
            </motion.div>
          </motion.div>
          
          {/* Image/Visual Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center"
          >
            <div className="relative flex items-center justify-center">
              {/* Custom circular orbit effect */}
              <div className="absolute w-80 h-80 md:w-96 md:h-96 rounded-full animate-pulse">
                <div className="w-full h-full rounded-full bg-gradient-to-r from-primary/30 via-transparent to-primary/30 animate-spin" style={{ animationDuration: '6s' }}></div>
              </div>
              <div className="absolute w-72 h-72 md:w-88 md:h-88 rounded-full animate-ping">
                <div className="w-full h-full rounded-full bg-gradient-to-r from-secondary/20 via-transparent to-secondary/20" style={{ animationDuration: '4s' }}></div>
              </div>
              
              {/* Main circular profile with orbit glow */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl z-10">
                <div className="absolute inset-0 rounded-full animate-pulse bg-gradient-to-r from-primary/20 via-transparent to-secondary/20"></div>
                <img 
                  src={profileImage} 
                  alt="Khant Nyar Thwin" 
                  className="relative z-10 w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;