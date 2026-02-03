import React from 'react';
import { ScrollTimeline, type TimelineEvent } from './lightswind/scroll-timeline';
import { Briefcase, GraduationCap, Building } from 'lucide-react';

const Experience: React.FC = () => {
  const timelineEvents: TimelineEvent[] = [
    {
      year: 'Current',
      title: 'Intern Frontend Developer',
      subtitle: 'Tech Breeze',
      description: 'Working on frontend development projects using modern web technologies. Developing responsive web applications with React and JavaScript ES6+, implementing UI designs with HTML5, CSS3, and Tailwind CSS, collaborating with senior developers on commercial projects, and using Git for version control and team collaboration.',
      icon: <Briefcase className="h-5 w-5 text-primary" />
    },
    {
      year: 'Jun 2024 - Present',
      title: 'Co-founder & Developer',
      subtitle: 'NPI Studio',
      description: 'Building freelance commercial projects with a focus on modern web solutions. Leading frontend development for client projects using React ecosystem, implementing responsive designs and user interfaces with Tailwind CSS, managing project workflows and client communications, and utilizing Git, GitHub, and modern development tools for project management.',
      icon: <Building className="h-5 w-5 text-primary" />
    },
    {
      year: 'Current',
      title: 'Computer Science & Engineering Student',
      subtitle: 'Myanmar Institute of Information Technology',
      description: 'Pursuing degree in Computer Science & Engineering with focus on web technologies. Studying computer science fundamentals including data structures and algorithms, developing projects with Java, Python, and PHP, learning database design and management with MySQL, and exploring AI/ML concepts and applications in technology projects.',
      icon: <GraduationCap className="h-5 w-5 text-primary" />
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <ScrollTimeline 
          events={timelineEvents}
          title="Professional Experience"
          subtitle="My educational background and professional experiences in technology"
          animationOrder="staggered"
          cardAlignment="alternating"
          lineColor="bg-primary/30"
          activeColor="bg-primary"
          progressIndicator={true}
          cardVariant="elevated"
          cardEffect="shadow"
          parallaxIntensity={0.1}
          progressLineWidth={3}
          dateFormat="badge"
          revealAnimation="slide"
          connectorStyle="line"
          perspective={true}
        />
      </div>
    </section>
  );
};

export default Experience;