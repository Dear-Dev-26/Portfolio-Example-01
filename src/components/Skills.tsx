import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlowingCard, GlowingCards } from './lightswind/glowing-cards';
import CustomGlassFolder from './lightswind/custom-glass-folder';
import SlidingLogoMarquee from './lightswind/sliding-logo-marquee';
import { 
  Code, 
  Globe, 
  Zap, 
  Database, 
  Settings, 
  Layers, 
  GitBranch, 
  Github, 
  Package, 
  Server, 
  Terminal,
  FileCode,
  Palette,
  Bot,
  Brain,
  Users,
  Crown,
  Puzzle
} from 'lucide-react';


const Skills: React.FC = () => {
  const [expandedFolder, setExpandedFolder] = useState<number | null>(null);
  
  const skillCategories = [
    {
      name: 'Frontend Development',
      skills: [
        { name: 'React', logo: <Code className="w-6 h-6" /> },
        { name: 'JavaScript', logo: <Globe className="w-6 h-6" /> },
        { name: 'TypeScript', logo: <FileCode className="w-6 h-6" /> },
        { name: 'HTML5', logo: <Layers className="w-6 h-6" /> },
        { name: 'CSS3', logo: <Palette className="w-6 h-6" /> },
        { name: 'Tailwind CSS', logo: <Zap className="w-6 h-6" /> },
        { name: 'Responsive UI', logo: <Globe className="w-6 h-6" /> },
        { name: 'Basic UX/UI', logo: <Palette className="w-6 h-6" /> },
      ],
    },
    {
      name: 'Backend & Programming',
      skills: [
        { name: 'Node.js', logo: <Server className="w-6 h-6" /> },
        { name: 'PHP', logo: <Terminal className="w-6 h-6" /> },
        { name: 'Java', logo: <Terminal className="w-6 h-6" /> },
        { name: 'Python', logo: <Terminal className="w-6 h-6" /> },
        { name: 'Express', logo: <Zap className="w-6 h-6" /> },
        { name: 'REST APIs', logo: <Database className="w-6 h-6" /> },
      ],
    },
    {
      name: 'Tools & Technologies',
      skills: [
        { name: 'Git', logo: <GitBranch className="w-6 h-6" /> },
        { name: 'GitHub', logo: <Github className="w-6 h-6" /> },
        { name: 'Docker', logo: <Package className="w-6 h-6" /> },
        { name: 'MySQL', logo: <Database className="w-6 h-6" /> },
        { name: 'MongoDB', logo: <Database className="w-6 h-6" /> },
        { name: 'Vite', logo: <Zap className="w-6 h-6" /> },
        { name: 'Bun', logo: <Zap className="w-6 h-6" /> },
        { name: 'Figma', logo: <Palette className="w-6 h-6" /> },
      ],
    },
    {
      name: 'Specialized Skills',
      skills: [
        { name: 'Robotics', logo: <Bot className="w-6 h-6" /> },
        { name: 'AI/ML', logo: <Brain className="w-6 h-6" /> },
        { name: 'Team Collab', logo: <Users className="w-6 h-6" /> },
        { name: 'Leadership', logo: <Crown className="w-6 h-6" /> },
        { name: 'Problem Solving', logo: <Puzzle className="w-6 h-6" /> },
      ],
    },
  ];

  return (
    <>
      <section id="skills" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text">Technical Skills</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
            <p className="text-text-light mt-4 max-w-2xl mx-auto">
              Technologies and tools I work with as a frontend developer and computer science student.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
            {skillCategories.map((category, index) => (
              <div className="flex justify-center w-full">
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-background-alt rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-border flex flex-col items-center text-center w-full max-w-xs"
                >
                  <div className="mb-4 w-full flex justify-center">
                    <div 
                      className="cursor-pointer"
                      onClick={() => setExpandedFolder(expandedFolder === index ? null : index)}
                    >
                      <CustomGlassFolder 
                        colorScheme="primary"
                        isOpen={expandedFolder === index}
                        icon={
                          <div className="flex flex-col items-center">
                            <h3 className="text-lg font-bold text-white drop-shadow-lg">
                              {category.name.charAt(0)}
                            </h3>
                            <p className="text-xs text-white/80 mt-1">{category.name.split(' ')[0]}</p>
                          </div>
                        }
                      />
                    </div>
                  </div>
                  <AnimatePresence>
                    {expandedFolder === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ 
                          duration: 0.5,
                          opacity: { duration: 0.3 },
                          height: { duration: 0.5 }
                        }}
                        className="flex flex-wrap gap-2 justify-center mt-2 w-full pt-2 overflow-hidden"
                      >
                        {category.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 20, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.8 }}
                            transition={{ 
                              delay: skillIndex * 0.15,
                              duration: 0.3
                            }}
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            className="mt-1"
                          >
                            <GlowingCard 
                              glowColor="#3b82f6"
                              className="px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 flex items-center gap-1"
                            >
                              <span className="mr-1">
                                {skill.logo}
                              </span>
                              <span className="text-xs font-medium text-text">
                                {skill.name}
                              </span>
                            </GlowingCard>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Sliding Logo Marquee */}
      <div className="py-12 mt-12">
        <SlidingLogoMarquee 
          items={[...skillCategories.flatMap(category => 
            category.skills.map(skill => ({
              id: `${category.name}-${skill.name}`,
              content: (
                <div className="flex flex-col items-center justify-center h-full w-full">
                  <div className="w-8 h-8">{skill.logo}</div>
                  <span className="text-xs mt-1 text-text-light">{skill.name}</span>
                </div>
              )
            }))
          )]}
          speed={40}
          pauseOnHover={true}
          showControls={false}
          height="120px"
        />
      </div>
    </>
  );
};

export default Skills;