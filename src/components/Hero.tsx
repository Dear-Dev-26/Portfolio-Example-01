import React from 'react';
import { motion } from 'framer-motion';
import { BorderBeam } from './lightswind/border-beam';
import { useTheme } from '../contexts/ThemeContext';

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
              <button className="px-8 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-light transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-transform duration-300">
                View Projects
              </button>
              <button className="px-8 py-3 bg-transparent border-2 border-primary text-primary font-medium rounded-lg hover:bg-primary hover:bg-opacity-10 transition-all">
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
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-primary to-primary-light rounded-full overflow-hidden shadow-2xl relative">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-full flex items-center justify-center text-gray-500">
                  Profile Image
                </div>
                <BorderBeam 
                  className="absolute inset-0 rounded-full"
                  size={100}
                  duration={8}
                  delay={0}
                  colorFrom={darkMode ? "#10B981" : "#059669"}
                  colorTo={darkMode ? "#34D399" : "#10B981"}
                  borderThickness={2}
                  opacity={0.5}
                  glowIntensity={0.3}
                  beamBorderRadius={9999}
                  reverse={true}
                  initialOffset={0}
                  speedMultiplier={1}
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-light rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
              <div className="absolute top-12 left-12 w-32 h-32 bg-primary-dark rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;