import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedNotification from './lightswind/animated-notification';
import { BorderBeam } from './lightswind/border-beam';
import { ShinyText } from './lightswind/shiny-text';
import { cn } from '../lib/utils';

import {
  ArrowLeft,
  Github,
  Clock
} from 'lucide-react';

// Import project logos
import lotusShrineLogo from '../assets/Lotus Shrine/LOGO.png';
import robopianodyLogo from '../assets/Robopianody/LOGO.webp';
import edupathLogo from '../assets/EduPath MM/LOGO.jpg';
import opgoLogo from '../assets/OpGO!!/LOGO.jpg';
import medihubLogo from '../assets/MediHUb/LOGO.png';
import baganFomoLogo from '../assets/Bagan FOMO/LOGO.png';
import bankSecurityLogo from '../assets/Bank Security System/LOGO.png';
import libraryManagementLogo from '../assets/Library Mamagement System/LOGO.jpg';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  logoUrl: string;
  sourceCodeType?: 'github' | 'google-drive' | 'none';
  sourceCodeLink?: string;
  detailedDescription?: string;
  features?: string[];
  challenges?: string[];
  achievements?: string[];
  demoLink?: string;
  span?: 'small' | 'medium' | 'large';
}

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [notificationVisible, setNotificationVisible] = useState<boolean>(false);
  const [notificationMessage, setNotificationMessage] = useState<string>('');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [expandedProjectId, setExpandedProjectId] = useState<number | null>(null);
  const [workspaceView, setWorkspaceView] = useState<'grid' | 'details'>('grid');

  const handleGitHubClick = (project: Project) => {
    if (project.sourceCodeType === 'none') {
      setNotificationMessage(`Source code not available for ${project.title}. This is a hardware/physical project.`);
      setNotificationVisible(true);
      setTimeout(() => setNotificationVisible(false), 3000);
    } else if (project.sourceCodeType === 'github' && project.sourceCodeLink) {
      window.open(project.sourceCodeLink, '_blank');
    } else if (project.sourceCodeType === 'google-drive' && project.sourceCodeLink) {
      window.open(project.sourceCodeLink, '_blank');
    }
  };

  const handleLearnMoreClick = (project: Project) => {
    // Simple implementation - could be a modal or a new page
    console.log('Learn more about:', project.title);
    setWorkspaceView('details');
  };

  const handleLiveDemoClick = (project: Project) => {
    setNotificationMessage(`${project.title} demo is coming soon! Stay tuned.`);
    setNotificationVisible(true);
    setTimeout(() => setNotificationVisible(false), 3000);
  };

  const toggleProjectDetails = (projectId: number) => {
    setExpandedProjectId(prev => {
      const isClosing = prev === projectId;
      setWorkspaceView(isClosing ? 'grid' : 'details');
      return isClosing ? null : projectId;
    });
  };

  const closeWorkspaceDetails = () => {
    setWorkspaceView('grid');
  };

  const projects: Project[] = [
    {
      id: 1,
      title: 'Lotus Shrine',
      description: 'A web-based virtual shrine experience developed with React and Tailwind, enabling users to explore pagodas from anywhere.',
      technologies: ['React', 'Tailwind CSS', 'Virtual Experience'],
      category: 'Web',
      logoUrl: lotusShrineLogo,
      sourceCodeType: 'github',
      sourceCodeLink: 'https://github.com/KhantNyrrThwin/Lotus_Shrine',
      detailedDescription: "Lotus Shrine offers a virtual pilgrimage experience, allowing users to explore Myanmar's sacred pagodas and learn about Buddhist culture.",
      features: ['360° virtual pagoda tours', 'Cultural and historical information', 'Guided meditation sessions'],
      demoLink: 'https://lotus-shrine-virtual.com',
      span: 'large'
    },
    {
      id: 2,
      title: 'Robopianody',
      description: 'A robotics pianist built with LEGO Mindstorms EV3, capable of playing music through automated motor control.',
      technologies: ['LEGO Mindstorms', 'Robotics'],
      category: 'Robotics',
      logoUrl: robopianodyLogo,
      sourceCodeType: 'none',
      demoLink: 'https://youtube.com/robopianody-demo',
      span: 'medium'
    },
    {
      id: 3,
      title: 'EduPath MM',
      description: 'An educational platform designed to provide learning resources and pathways for students in Myanmar.',
      technologies: ['React', 'EdTech', 'Web'],
      category: 'Web',
      logoUrl: edupathLogo,
      sourceCodeType: 'github',
      sourceCodeLink: 'https://github.com/KhantNyrrThwin/EduPath-MM',
      demoLink: 'https://edupath-mm.com/demo',
      span: 'medium'
    },
    {
      id: 4,
      title: 'OpGO!!',
      description: 'An educational simulator that simplifies learning microprocessor architecture through interactive visuals.',
      technologies: ['EdTech', 'Simulation'],
      category: 'Web',
      logoUrl: opgoLogo,
      sourceCodeType: 'github',
      sourceCodeLink: 'https://github.com/KhantNyrrThwin/OpGO-',
      demoLink: 'https://opgo-simulator.edu/demo',
      span: 'medium'
    },
    {
      id: 5,
      title: 'MediHub',
      description: 'A digital healthcare platform focused on improving medical information access and patient engagement.',
      technologies: ['React', 'Tailwind', 'HealthTech'],
      category: 'Web',
      logoUrl: medihubLogo,
      sourceCodeType: 'github',
      sourceCodeLink: 'https://github.com/username/medihub',
      demoLink: 'https://demo.medi-hub.com',
      span: 'medium'
    },
    {
      id: 6,
      title: 'Bagan FOMO',
      description: 'A tourism application designed to help travelers discover and explore Bagan with a modern user experience.',
      technologies: ['React Native', 'Tourism Tech'],
      category: 'Mobile',
      logoUrl: baganFomoLogo,
      sourceCodeType: 'google-drive',
      sourceCodeLink: 'https://drive.google.com/file/d/1CvgUL_cJjI8RhC7NxIOFE8SSyCxkLPJ1/view?usp=sharing',
      demoLink: 'https://bagan-fomo.com/demo',
      span: 'large'
    },
    {
      id: 7,
      title: 'Bank Security System',
      description: 'An Arduino-powered security system designed to enhance physical banking protection.',
      technologies: ['Arduino', 'Security Systems'],
      category: 'Hardware',
      logoUrl: bankSecurityLogo,
      sourceCodeType: 'none',
      demoLink: 'https://youtube.com/bank-security-demo',
      span: 'medium'
    },
    {
      id: 8,
      title: 'Library Management System',
      description: 'A full-stack academic project built with JSP and MySQL for efficient library operations.',
      technologies: ['JSP', 'MySQL', 'Full-stack'],
      category: 'Web',
      logoUrl: libraryManagementLogo,
      sourceCodeType: 'google-drive',
      sourceCodeLink: 'https://drive.google.com/drive/folders/example-library-management',
      demoLink: 'https://library-system-demo.com',
      span: 'medium'
    },
  ];

  const categories = ['All', 'Web', 'Hardware', 'Robotics', 'Mobile'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  const getSpanClass = () => '';

  return (
    <section id="projects" className="py-20 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <ShinyText className='text-3xl md:text-4xl' speed={4}>My Creative Projects</ShinyText>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
          <p className="text-text-light max-w-2xl mx-auto text-lg italic">
            "Innovation is taking two things that already exist and putting them together in a new way."
          </p>
        </motion.div>

        {/* Desktop-style Layout */}
        <div>
          {/* Workspace */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="relative rounded-3xl border border-border bg-background-alt/30 backdrop-blur-md shadow-2xl overflow-hidden"
          >
            {/* Desktop Wallpaper */}
            <div className="absolute inset-0 bg-background" />
            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between px-5 py-3 border-b border-white/10 bg-gradient-to-r from-white/20 to-transparent">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                </div>
                <div className="text-xs text-text-light">Projects Workspace</div>
                <div className="flex items-center gap-2 ml-4">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setActiveFilter(category)}
                      className={cn(
                        "px-3 py-1 rounded-lg text-xs font-medium transition-all duration-300",
                        activeFilter === category
                          ? "bg-primary text-white shadow-md"
                          : "bg-white/10 text-text hover:bg-white/20"
                      )}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              <div className="text-xs text-text-light">{filteredProjects.length} items</div>
            </div>

            {/* Workspace Content */}
            {workspaceView === 'details' && expandedProjectId !== null ? (
              <div className="relative z-10 p-6">
                {(() => {
                  const project = projects.find((p) => p.id === expandedProjectId);
                  if (!project) return null;
                  return (
                    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
                      <div className="flex flex-col items-center justify-start">
                        <div className="w-44 h-44 md:w-56 md:h-56">
                          <img
                            src={project.logoUrl}
                            alt={project.title}
                            className="w-full h-full object-contain drop-shadow-xl"
                          />
                        </div>
                        <h3 className="mt-4 text-xl font-bold text-text text-center">
                          {project.title}
                        </h3>
                      </div>
                      <div>
                        <button
                          type="button"
                          onClick={closeWorkspaceDetails}
                          className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/20 border border-white/20 hover:bg-white/30 transition"
                        >
                          <ArrowLeft size={14} />
                          Back
                        </button>
                        <p className="text-sm text-text-light mb-4">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-[10px] uppercase tracking-tighter font-extrabold text-primary/80 bg-primary/10 px-2 py-0.5 rounded-md"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-3">
                          <button
                            onClick={() => handleLiveDemoClick(project)}
                            className="px-4 py-2 bg-primary/80 hover:bg-primary text-white text-xs font-bold rounded-xl transition-all duration-300 shadow-lg shadow-primary/20 flex items-center gap-2 cursor-pointer"
                          >
                            <Clock size={14} />
                            Coming Soon
                          </button>
                          <button
                            onClick={() => handleGitHubClick(project)}
                            className={cn(
                              "px-4 py-2 rounded-xl transition-all duration-300 text-xs font-bold",
                              project.sourceCodeType !== 'none'
                                ? "bg-text text-background hover:bg-primary hover:text-white shadow-md"
                                : "bg-gray-400/10 text-gray-500 cursor-not-allowed border border-gray-400/20"
                            )}
                            title={project.sourceCodeType !== 'none' ? "Source Code" : "Source Unavailable"}
                            disabled={project.sourceCodeType === 'none'}
                          >
                            Source
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 p-6 place-items-center">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className={cn(
                      "relative group rounded-2xl overflow-hidden bg-transparent transition-all duration-300",
                      "hover:bg-white/5 hover:shadow-lg hover:shadow-primary/10",
                      "aspect-square w-full max-w-[180px]"
                    )}
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                  >
                    {/* App-style Card Shell removed for simple layout */}

                    <div className="h-full flex flex-col items-center justify-center p-3 relative z-20 text-center">
                      {/* Logo */}
                      <div className="flex items-center justify-center w-full">
                        <button
                          type="button"
                          onClick={() => toggleProjectDetails(project.id)}
                          className="group/logo relative w-full flex flex-col items-center"
                          aria-expanded={expandedProjectId === project.id}
                          aria-label={`Toggle details for ${project.title}`}
                        >
                          <div className="relative flex items-center justify-center mx-auto w-20 h-20 md:w-24 md:h-24">
                            <img
                              src={project.logoUrl}
                              alt={project.title}
                              className="w-full h-full object-contain transition-transform duration-300 group-hover/logo:scale-105"
                            />
                          </div>
                        </button>
                      </div>

                      {/* Title under laptop */}
                      <div className="mt-2 text-center">
                        <h3 className="text-sm font-semibold text-text group-hover:text-primary transition-colors duration-300 leading-tight min-h-[2rem] flex items-center justify-center">
                          {project.title}
                        </h3>
                      </div>

                      {/* Details Panel (Laptop Screen) */}
                    </div>

                    {/* Background Decoration */}
                    <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none group-hover:opacity-[0.05] transition-opacity" />
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Animated Notification */}
      {notificationVisible && (
        <div className="fixed bottom-10 right-10 z-50">
          <AnimatedNotification
            notifications={[
              {
                id: "project-note",
                user: { name: "Note" },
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