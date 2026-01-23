import React from 'react';
import { motion } from 'framer-motion';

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
            <div className="bg-background-alt rounded-2xl shadow-xl p-8 border border-border">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-shrink-0">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-48 h-48 flex items-center justify-center text-gray-500">
                    Profile Picture
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-text">Hello! I'm Khant Nyar Thwin</h3>
                  <p className="text-text-light mb-4">
                    I'm a passionate frontend developer and currently a Computer Science & Engineering student at Myanmar Institute of Information Technology. I'm also interning as a frontend developer at Tech Breeze and developing my skills in UX/UI design.
                  </p>
                  <p className="text-text-light mb-4">
                    In June last year, I co-founded NPI Studio with my friend where we build freelance commercial projects. My journey in web development has been exciting and I'm constantly learning new technologies and improving my skills.
                  </p>
                  <p className="text-text-light">
                    As a UX/UI beginner, I'm actively learning design principles and incorporating them into my frontend development work to create better user experiences.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-background-alt rounded-2xl shadow-xl p-8 border border-border">
              <h3 className="text-xl font-bold mb-4 flex items-center text-text">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 mr-2 text-primary"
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
                Background & Education
              </h3>
              <p className="text-text-light">
                Currently pursuing a degree in Computer Science & Engineering at Myanmar Institute of Information Technology with a focus on web technologies and user experience design.
              </p>
            </div>

            <div className="bg-background-alt rounded-2xl shadow-xl p-8 border border-border">
              <h3 className="text-xl font-bold mb-4 flex items-center text-text">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 mr-2 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Technical Skills
              </h3>
              <p className="text-text-light">
                Proficient in frontend technologies including React, JavaScript (ES6+), HTML5/CSS3, and Tailwind CSS. Experienced with backend technologies like PHP and Java, along with tools such as Git, Docker, and MySQL. Also exploring AI/ML projects and robotics.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;