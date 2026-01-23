import React from 'react';
import { motion } from 'framer-motion';

interface Achievement {
  id: number;
  title: string;
  description: string;
  date: string;
  type: 'award' | 'certificate' | 'competition' | 'event' | 'project';
}

const Achievements: React.FC = () => {
  const achievements: Achievement[] = [
    {
      id: 1,
      title: 'Co-founded NPI Studio',
      description: 'Started a freelance studio to build commercial web projects with modern technologies',
      date: '2024',
      type: 'project'
    },
    {
      id: 2,
      title: 'Internship at Tech Breeze',
      description: 'Gaining hands-on experience in frontend development with React and JavaScript',
      date: 'Current',
      type: 'project'
    },
    {
      id: 3,
      title: 'University Studies',
      description: 'Pursuing Computer Science & Engineering degree with focus on web technologies',
      date: 'Current',
      type: 'certificate'
    },
    {
      id: 4,
      title: 'Frontend Development Skills',
      description: 'Proficient in React, JavaScript ES6+, HTML5/CSS3, and Tailwind CSS',
      date: '2024',
      type: 'award'
    },
    {
      id: 5,
      title: 'UI/UX Design Learning',
      description: 'Developing skills in user experience and interface design principles',
      date: '2024',
      type: 'certificate'
    },
    {
      id: 6,
      title: 'Freelance Projects',
      description: 'Successfully delivered multiple client projects through NPI Studio',
      date: '2024',
      type: 'project'
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'award':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        );
      case 'certificate':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        );
      case 'competition':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        );
      case 'event':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        );
      case 'project':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'award': return 'bg-warning bg-opacity-10 text-warning';
      case 'certificate': return 'bg-primary bg-opacity-10 text-primary';
      case 'competition': return 'bg-error bg-opacity-10 text-error';
      case 'event': return 'bg-success bg-opacity-10 text-success';
      case 'project': return 'bg-primary-light bg-opacity-10 text-primary-light';
      default: return 'bg-border text-text-light';
    }
  };

  return (
    <section id="achievements" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text">Journey & Achievements</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
          <p className="text-text-light mt-4 max-w-2xl mx-auto">
            Milestones and accomplishments in my development journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background-alt rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-border"
            >
              <div className="flex items-start">
                <div className={`p-3 rounded-lg ${getTypeColor(achievement.type)}`}>
                  {getTypeIcon(achievement.type)}
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-bold mb-1 text-text">{achievement.title}</h3>
                  <p className="text-text-light text-sm mb-2">{achievement.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs px-2 py-1 bg-border text-text-light rounded">
                      {achievement.date}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded capitalize ${getTypeColor(achievement.type)}`}>
                      {achievement.type}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;