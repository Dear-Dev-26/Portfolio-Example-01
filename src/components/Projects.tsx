import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  imageUrl: string;
}

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  
  const projects: Project[] = [
    {
      id: 1,
      title: 'RoboPianody',
      description: 'A robotics pianist built with LEGO Mindstorms EV3, capable of playing music through automated motor control.',
      technologies: ['LEGO Mindstorms EV3', 'Robotics'],
      category: 'Robotics',
      imageUrl: '',
    },
    {
      id: 2,
      title: 'Bank Security System',
      description: 'An Arduino-powered security system designed to enhance physical banking protection.',
      technologies: ['Arduino', 'Security Systems'],
      category: 'Hardware',
      imageUrl: '',
    },
    {
      id: 3,
      title: 'MediHub',
      description: 'A digital healthcare platform focused on improving medical information access and patient engagement.',
      technologies: ['React', 'Tailwind CSS', 'Healthcare Tech'],
      category: 'Web',
      imageUrl: '',
    },
    {
      id: 4,
      title: 'Bagan FOMO',
      description: 'A tourism application designed to help travelers discover and explore Bagan with a modern user experience.',
      technologies: ['React Native', 'Tourism Tech'],
      category: 'Web',
      imageUrl: '',
    },
    {
      id: 5,
      title: 'Trash to Treasure',
      description: 'A sustainability-focused solution encouraging recycling and creative reuse of waste materials.',
      technologies: ['React', 'Sustainability Tech'],
      category: 'Web',
      imageUrl: '',
    },
    {
      id: 6,
      title: 'Lotus Shrine',
      description: 'A web-based virtual shrine experience developed with React and Tailwind, enabling users to explore pagodas from anywhere.',
      technologies: ['React', 'Tailwind CSS', 'Virtual Experience'],
      category: 'Web',
      imageUrl: '',
    },
    {
      id: 7,
      title: 'OpGo!!',
      description: 'An educational simulator that simplifies learning microprocessor architecture through interactive visuals.',
      technologies: ['Educational Tech', 'Simulation'],
      category: 'Web',
      imageUrl: '',
    },
    {
      id: 8,
      title: 'Library Management System',
      description: 'A full-stack academic project built with JSP and MySQL for efficient library operations.',
      technologies: ['JSP', 'MySQL', 'Full-stack'],
      category: 'Web',
      imageUrl: '',
    },
    {
      id: 9,
      title: 'Multilingual',
      description: 'A Java-based language learning game that supports multiple languages.',
      technologies: ['Java', 'Language Learning'],
      category: 'Web',
      imageUrl: '',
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background-alt rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-border"
            >
              <div className="h-48 bg-gradient-to-r from-primary to-primary-light flex items-center justify-center">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center text-gray-500">
                  Image
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-text">{project.title}</h3>
                  <span className="text-xs px-2 py-1 bg-primary bg-opacity-10 text-primary rounded-full">
                    {project.category}
                  </span>
                </div>
                <p className="text-text-light mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 bg-border text-text-light rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 py-2 bg-primary text-white rounded-lg hover:bg-primary-light transition-all">
                    Demo
                  </button>
                  <button className="flex-1 py-2 bg-border text-text hover:bg-primary-light hover:bg-opacity-20 transition-all">
                    GitHub
                  </button>
                  <button className="px-4 py-2 bg-transparent border border-border text-text rounded-lg hover:bg-border transition-all">
                    View
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;