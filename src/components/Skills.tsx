import React from 'react';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      name: 'Frontend Development',
      skills: ['React', 'JavaScript (ES6+)', 'HTML5/CSS3', 'Tailwind CSS', 'Responsive UI Design', 'Basic UX/UI Principles'],
    },
    {
      name: 'Backend & Programming',
      skills: ['PHP', 'Java', 'Python'],
    },
    {
      name: 'Tools & Technologies',
      skills: ['Git & GitHub', 'Docker', 'Postman', 'MySQL', 'Vite/Bun', 'Figma'],
    },
    {
      name: 'Specialized Skills',
      skills: ['Robotics (LEGO EV3)', 'AI/ML Projects', 'Team Collaboration', 'Project Leadership', 'Problem Solving'],
    },
  ];

  return (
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background-alt rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-border"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center text-text">
                <span className="w-3 h-3 bg-primary rounded-full mr-3"></span>
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-primary bg-opacity-10 text-white rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;