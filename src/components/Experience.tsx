import React from 'react';
import { ScrollTimeline, type TimelineEvent } from './lightswind/scroll-timeline';
import { Briefcase, GraduationCap, Building } from 'lucide-react';

const Experience: React.FC = () => {
  const timelineEvents: TimelineEvent[] = [
    {
      year: 'Current',
      title: 'Intern Frontend Developer',
      subtitle: 'Company A',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      icon: <Briefcase className="h-5 w-5 text-primary" />
    },
    {
      year: 'Jun 2024 - Present',
      title: 'Co-founder & Developer',
      subtitle: 'Company B',
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      icon: <Building className="h-5 w-5 text-primary" />
    },
    {
      year: 'Current',
      title: 'Computer Science & Engineering Student',
      subtitle: 'University Name',
      description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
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