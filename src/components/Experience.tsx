import React from 'react';
import { motion } from 'framer-motion';

interface ExperienceItem {
  id: number;
  company: string;
  position: string;
  period: string;
  description: string;
  achievements: string[];
}

const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      id: 1,
      company: 'Tech Breeze',
      position: 'Intern Frontend Developer',
      period: 'Current',
      description: 'Working on frontend development projects using modern web technologies.',
      achievements: [
        'Developing responsive web applications with React and JavaScript ES6+',
        'Implementing UI designs with HTML5, CSS3, and Tailwind CSS',
        'Collaborating with senior developers on commercial projects',
        'Using Git for version control and team collaboration'
      ]
    },
    {
      id: 2,
      company: 'NPI Studio',
      position: 'Co-founder & Developer',
      period: 'June 2024 - Present',
      description: 'Building freelance commercial projects with a focus on modern web solutions.',
      achievements: [
        'Leading frontend development for client projects using React ecosystem',
        'Implementing responsive designs and user interfaces with Tailwind CSS',
        'Managing project workflows and client communications',
        'Utilizing Git, GitHub, and modern development tools for project management'
      ]
    },
    {
      id: 3,
      company: 'Myanmar Institute of Information Technology',
      position: 'Computer Science & Engineering Student',
      period: 'Current',
      description: 'Pursuing degree in Computer Science & Engineering with focus on web technologies.',
      achievements: [
        'Studying computer science fundamentals including data structures and algorithms',
        'Developing projects with Java, Python, and PHP',
        'Learning database design and management with MySQL',
        'Exploring AI/ML concepts and applications in technology projects'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text">Professional Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
          <p className="text-text-light mt-4 max-w-2xl mx-auto">
            My educational background and professional experiences in technology.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border hidden md:block"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background-alt hidden md:block"></div>
                
                {/* Date */}
                <div className={`mb-4 md:mb-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12 md:text-right' : 'md:pr-12 md:text-left'} text-center`}>
                  <span className="inline-block px-4 py-1 bg-primary bg-opacity-10 text-primary rounded-full font-medium">
                    {exp.period}
                  </span>
                </div>
                
                {/* Content */}
                <div className="md:w-1/2">
                  <div className="bg-background-alt rounded-2xl shadow-lg p-6 md:mx-6 border border-border">
                    <h3 className="text-xl font-bold text-text">{exp.position}</h3>
                    <p className="text-primary font-medium mb-3">{exp.company}</p>
                    <p className="text-text-light mb-4">{exp.description}</p>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-text-light">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;