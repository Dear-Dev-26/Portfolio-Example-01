import React from 'react';
import { motion } from 'framer-motion';
import { Avatar, AvatarImage, AvatarFallback } from './lightswind/avatar';
import { Card, CardContent, CardHeader, CardTitle } from './lightswind/card';
import { BorderBeam } from './lightswind/border-beam';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="overflow-hidden border border-border shadow-lg hover:shadow-xl transition-shadow duration-300 relative group">
              <BorderBeam 
                size={250}
                duration={12}
                delay={9}
                colorFrom="hsl(var(--primary))"
                colorTo="hsl(var(--secondary))"
                className="group-hover:opacity-100 opacity-30 transition-opacity duration-300"
              />
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                  <motion.div 
                    className="flex-shrink-0"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Avatar className="w-48 h-48 md:w-56 md:h-56 border-4 border-primary/20 shadow-lg">
                      <AvatarImage 
                        src="/src/assets/KNT Profile.jpg" 
                        alt="Khant Nyar Thwin" 
                      />
                      <AvatarFallback className="text-4xl font-bold bg-primary text-white">
                        KNT
                      </AvatarFallback>
                    </Avatar>
                  </motion.div>
                  <div className="text-center md:text-left">
                    <motion.h3 
                      className="text-2xl md:text-3xl font-bold mb-4 text-text"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      Hello! I'm <br /> <span className="text-primary">Khant Nyar Thwin</span>
                    </motion.h3>
                    <motion.p 
                      className="text-text-light mb-4 leading-relaxed"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      I'm a passionate frontend developer and currently a Computer Science & Engineering student at Myanmar Institute of Information Technology. I'm also interning as a frontend developer at Tech Breeze and developing my skills in UX/UI design.
                    </motion.p>
                    <motion.p 
                      className="text-text-light mb-4 leading-relaxed"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      In June last year, I co-founded NPI Studio with my friend where we build freelance commercial projects. My journey in web development has been exciting and I'm constantly learning new technologies and improving my skills.
                    </motion.p>
                    <motion.p 
                      className="text-text-light leading-relaxed"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      As a UX/UI beginner, I'm actively learning design principles and incorporating them into my frontend development work to create better user experiences.
                    </motion.p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <Card className="border border-border shadow-md hover:shadow-lg transition-all duration-300 relative group overflow-hidden">
              <BorderBeam 
                size={150}
                duration={15}
                delay={3}
                colorFrom="hsl(var(--primary))"
                colorTo="hsl(var(--primary)/0.5)"
                className="group-hover:opacity-100 opacity-20 transition-opacity duration-300"
              />
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                      />
                    </svg>
                  </div>
                  Background & Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-text-light">
                  Currently pursuing a degree in Computer Science & Engineering at Myanmar Institute of Information Technology with a focus on web technologies and user experience design.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border shadow-md hover:shadow-lg transition-all duration-300 relative group overflow-hidden">
              <BorderBeam 
                size={150}
                duration={15}
                delay={6}
                colorFrom="hsl(var(--secondary))"
                colorTo="hsl(var(--secondary)/0.5)"
                className="group-hover:opacity-100 opacity-20 transition-opacity duration-300"
              />
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <motion.div 
                    className="p-2 rounded-lg bg-secondary/10"
                    whileHover={{ 
                      scale: 1.1,
                      rotate: [0, -10, 10, 0],
                      backgroundColor: 'hsl(var(--secondary)/0.2)',
                      transition: { duration: 0.3 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      animate={{
                        y: [0, -3, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </motion.svg>
                  </motion.div>
                  Technical Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-text-light">
                  Proficient in frontend technologies including React, JavaScript (ES6+), HTML5/CSS3, and Tailwind CSS. Experienced with backend technologies like PHP and Java, along with tools such as Git, Docker, and MySQL. Also exploring AI/ML projects and robotics.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border shadow-md hover:shadow-lg transition-all duration-300 relative group overflow-hidden">
              <BorderBeam 
                size={150}
                duration={15}
                delay={9}
                colorFrom="hsl(var(--accent))"
                colorTo="hsl(var(--accent)/0.5)"
                className="group-hover:opacity-100 opacity-20 transition-opacity duration-300"
              />
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <motion.div 
                    className="p-2 rounded-lg bg-accent/10"
                    whileHover={{ 
                      scale: 1.1,
                      backgroundColor: 'hsl(var(--accent)/0.2)',
                      transition: { duration: 0.3 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      animate={{
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </motion.svg>
                  </motion.div>
                  Professional Experience
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-text-light">
                  Interning at Tech Breeze as a frontend developer while co-founding NPI Studio for freelance commercial projects. Combining academic knowledge with real-world development experience to deliver quality solutions.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;