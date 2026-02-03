import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlowingCard, GlowingCards } from './lightswind/glowing-cards';
import CustomGlassFolder from './lightswind/custom-glass-folder';
import AnimatedNotification from './lightswind/animated-notification';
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
  Puzzle,
  Eye,
  Shield,
  Heart,
  MapPin,
  BookOpen,
  Gamepad2,
  Languages,
  Smartphone,
  Recycle
} from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  imageUrl: string;
  icon: React.ReactNode;
  sourceCodeType?: 'github' | 'google-drive' | 'none'; // Different types of source code availability
  sourceCodeLink?: string; // Link to GitHub repo or Google Drive
}

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [notificationVisible, setNotificationVisible] = useState<boolean>(false);
  const [notificationMessage, setNotificationMessage] = useState<string>('');
  
  const handleGitHubClick = (project: Project) => {
    if (project.sourceCodeType === 'none') {
      setNotificationMessage(`Source code not available for ${project.title}. This is a hardware/physical project.`);
      setNotificationVisible(true);
      setTimeout(() => setNotificationVisible(false), 3000); // Hide after 3 seconds
    } else if (project.sourceCodeType === 'github' && project.sourceCodeLink) {
      // Navigate to GitHub repository
      window.open(project.sourceCodeLink, '_blank');
    } else if (project.sourceCodeType === 'google-drive' && project.sourceCodeLink) {
      // Navigate to Google Drive link
      window.open(project.sourceCodeLink, '_blank');
    }
  };
  
  const projects: Project[] = [
    {
      id: 1,
      title: 'RoboPianody',
      description: 'A robotics pianist built with LEGO Mindstorms EV3, capable of playing music through automated motor control.',
      technologies: ['LEGO Mindstorms EV3', 'Robotics'],
      category: 'Robotics',
      imageUrl: '',
      icon: <Bot className="w-8 h-8 text-primary" />,
      sourceCodeType: 'none', // Hardware project - no source code available
    },
    {
      id: 2,
      title: 'Bank Security System',
      description: 'An Arduino-powered security system designed to enhance physical banking protection.',
      technologies: ['Arduino', 'Security Systems'],
      category: 'Hardware',
      imageUrl: '',
      icon: <Shield className="w-8 h-8 text-primary" />,
      sourceCodeType: 'none', // Hardware project - no source code available
    },
    {
      id: 3,
      title: 'MediHub',
      description: 'A digital healthcare platform focused on improving medical information access and patient engagement.',
      technologies: ['React', 'Tailwind CSS', 'Healthcare Tech'],
      category: 'Web',
      imageUrl: '',
      icon: <Heart className="w-8 h-8 text-primary" />,
      sourceCodeType: 'github', // Web project - source code available on GitHub
      sourceCodeLink: 'https://github.com/username/medihub', // Example link
    },
    {
      id: 4,
      title: 'Bagan FOMO',
      description: 'A tourism application designed to help travelers discover and explore Bagan with a modern user experience.',
      technologies: ['React Native', 'Tourism Tech'],
      category: 'Web',
      imageUrl: '',
      icon: <MapPin className="w-8 h-8 text-primary" />,
      sourceCodeType: 'github', // Web project - source code available on GitHub
      sourceCodeLink: 'https://github.com/username/bagan-fomo', // Example link
    },
    {
      id: 5,
      title: 'Trash to Treasure',
      description: 'A sustainability-focused solution encouraging recycling and creative reuse of waste materials.',
      technologies: ['React', 'Sustainability Tech'],
      category: 'Web',
      imageUrl: '',
      icon: <Recycle className="w-8 h-8 text-primary" />,
      sourceCodeType: 'google-drive', // Web project - source code available on Google Drive
      sourceCodeLink: 'https://drive.google.com/drive/folders/example-trash-to-treasure', // Example link
    },
    {
      id: 6,
      title: 'Lotus Shrine',
      description: 'A web-based virtual shrine experience developed with React and Tailwind, enabling users to explore pagodas from anywhere.',
      technologies: ['React', 'Tailwind CSS', 'Virtual Experience'],
      category: 'Web',
      imageUrl: '',
      icon: <Globe className="w-8 h-8 text-primary" />,
      sourceCodeType: 'github', // Web project - source code available on GitHub
      sourceCodeLink: 'https://github.com/username/lotus-shrine', // Example link
    },
    {
      id: 7,
      title: 'OpGo!!',
      description: 'An educational simulator that simplifies learning microprocessor architecture through interactive visuals.',
      technologies: ['Educational Tech', 'Simulation'],
      category: 'Web',
      imageUrl: '',
      icon: <BookOpen className="w-8 h-8 text-primary" />,
      sourceCodeType: 'none', // Educational project - no source code available
    },
    {
      id: 8,
      title: 'Library Management System',
      description: 'A full-stack academic project built with JSP and MySQL for efficient library operations.',
      technologies: ['JSP', 'MySQL', 'Full-stack'],
      category: 'Web',
      imageUrl: '',
      icon: <Database className="w-8 h-8 text-primary" />,
      sourceCodeType: 'google-drive', // Academic project - source code available on Google Drive
      sourceCodeLink: 'https://drive.google.com/drive/folders/example-library-management', // Example link
    },
    {
      id: 9,
      title: 'Multilingual',
      description: 'A Java-based language learning game that supports multiple languages.',
      technologies: ['Java', 'Language Learning'],
      category: 'Web',
      imageUrl: '',
      icon: <Languages className="w-8 h-8 text-primary" />,
      sourceCodeType: 'github', // Web project - source code available on GitHub
      sourceCodeLink: 'https://github.com/username/multilingual-game', // Example link
    },
  ];

  const categories = ['All', 'Web', 'Hardware', 'Robotics'];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text">My Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
          <p className="text-text-light mt-4 max-w-2xl mx-auto">
            A collection of projects showcasing my diverse technical skills and interests.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeFilter === category
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-background-alt text-text hover:bg-primary-light hover:bg-opacity-20 border border-border'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects List - One per row */}
        <div className="space-y-12">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="w-full"
              >
                <GlowingCard 
                  glowColor="#3b82f6"
                  className="relative overflow-hidden bg-background-alt rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 border border-border p-0"
                >
                  <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Project Icon Section */}
                    <div className="md:w-1/4 p-8 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
                      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                      <div className="relative z-10 flex flex-col items-center">
                        {/* Zip-Zap Style Image Placeholder with Advanced Effects */}
                        <div className="relative mb-4 w-24 h-24 overflow-hidden rounded-2xl bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/20 flex items-center justify-center group">
                          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          <div className="absolute -inset-2 bg-gradient-to-r from-primary to-secondary blur-sm opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                          <div className="absolute inset-0" style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
                            opacity: 0.3
                          }}></div>
                          <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                            {project.icon}
                          </div>
                        </div>
                        <span className="mt-3 text-sm font-semibold text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    
                    {/* Project Content Section */}
                    <div className="md:w-3/4 p-8 bg-gradient-to-br from-background to-background-alt/50 relative overflow-hidden">
                      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
                      <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-2xl font-bold text-text">{project.title}</h3>
                        </div>
                        <p className="text-text-light mb-6 text-lg">{project.description}</p>
                        
                        <div className="mb-6">
                          <h4 className="font-semibold text-text mb-3">Technologies:</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <GlowingCard 
                                key={tech}
                                glowColor="#10b981"
                                className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs"
                              >
                                {tech}
                              </GlowingCard>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex gap-4">
                          <button className="px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-light transition-all duration-300 flex items-center gap-2">
                            <Globe className="w-4 h-4" />
                            Live Demo
                          </button>
                          <button 
                            className={`px-6 py-2.5 ${
                              project.sourceCodeType !== 'none'
                                ? 'bg-border text-text hover:bg-primary-light hover:bg-opacity-20' 
                                : 'bg-border text-text opacity-70 cursor-not-allowed'
                            } transition-all duration-300 flex items-center gap-2`}
                            onClick={(e) => {
                              e.preventDefault();
                              handleGitHubClick(project);
                            }}
                            disabled={project.sourceCodeType === 'none'}
                          >
                            <Github className="w-4 h-4" />
                            {project.sourceCodeType !== 'none' ? 'Source Code' : 'Source Code Unavailable'}
                          </button>
                          <button className="px-6 py-2.5 border border-border text-text hover:bg-border transition-all duration-300">
                            Learn More
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlowingCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Animated Notification for projects without source code */}
      {notificationVisible && (
        <div className="fixed top-4 right-4 z-50">
          <AnimatedNotification
            notifications={[
              {
                id: "source-code-notification",
                user: { name: "Project Info" },
                message: notificationMessage,
                type: "warning"
              }
            ]}
            maxNotifications={1}
            autoGenerate={false}
            variant="glass"
            showAvatars={false}
            allowDismiss={true}
            onNotificationDismiss={() => setNotificationVisible(false)}
          />
        </div>
      )}
    </section>
  );
};

export default Projects;