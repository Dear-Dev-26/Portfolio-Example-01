import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download } from 'lucide-react';
import meSayingThankYouImg from '../assets/Me Saying Thank You.png';
import cvDownloadGif from '../assets/CV Download.gif';
import resumePdf from '../assets/Khant Nyar Thwin Resume 2026.pdf';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloadReady, setDownloadReady] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/justicforyang@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setShowModal(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        alert('Something went wrong. Please try again later.');
      }
    } catch (error) {
      alert('Error sending message. Please try again. ' + (error instanceof Error ? error.message : ''));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownload = () => {
    setShowDownloadModal(true);
    setDownloadReady(false);

    // Simulate creation/generation process
    setTimeout(() => {
      setDownloadReady(true);
    }, 3000); // 3 seconds for the GIF animation
  };

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Khant_Nyar_Thwin_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Close modal after download triggers
    setTimeout(() => {
      setShowDownloadModal(false);
      setDownloadReady(false);
    }, 500);
  };

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/KhantNyrrThwin',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/k-nyrr-thwin?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      )
    },
    {
      name: 'Telegram',
      url: 'http://t.me/AbcdKntt',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.14.141-.259.259-.427.259l.213-3.053 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.136-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
        </svg>
      )
    }

  ];

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text">Get In Touch</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
          <p className="text-text-light mt-4 max-w-2xl mx-auto">
            Interested in working together on a project? Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background-alt rounded-2xl shadow-lg p-8 border border-border"
          >
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="name" className="block text-text mb-2 font-medium">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                  placeholder="Your name"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-text mb-2 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-text mb-2 font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 bg-primary text-white font-medium rounded-lg transition-all shadow-lg duration-300 ${isSubmitting
                  ? 'opacity-70 cursor-not-allowed'
                  : 'hover:bg-primary-light hover:shadow-xl hover:-translate-y-1'
                  }`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="bg-background-alt rounded-2xl shadow-lg p-8 mb-8 border border-border">
                <h3 className="text-2xl font-bold mb-4 text-text">Contact Information</h3>
                <p className="text-text-light mb-6">
                  Reach out through any of the following channels:
                </p>

                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 p-3 bg-primary bg-opacity-10 text-white rounded-lg">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-bold text-lg text-text">Email</h4>
                      <p className="text-text-light">justicforyang@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 p-3 bg-primary bg-opacity-10 text-white rounded-lg">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-bold text-lg text-text">Phone</h4>
                      <p className="text-text-light">+95 998 807 8476</p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={handleDownload}
                      className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary to-purple-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all transform hover:scale-[1.02] active:scale-95 group"
                    >
                      <Download size={20} className="group-hover:animate-bounce" />
                      <span>Download Resume</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-background-alt rounded-2xl shadow-lg p-8 border border-border">
                <h3 className="text-2xl font-bold mb-4 text-text">Connect With Me</h3>
                <p className="text-text-light mb-4">
                  Follow my journey as a frontend developer and designer
                </p>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-border text-text rounded-lg transition-all duration-300 hover:bg-primary hover:text-white hover:scale-110 hover:shadow-xl"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-background-alt relative w-full max-w-md rounded-2xl shadow-2xl border border-border overflow-hidden flex flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-32 relative hidden sm:block flex-shrink-0">
                <img
                  src={meSayingThankYouImg}
                  alt="Me saying thank you"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 p-6 flex flex-col justify-center text-left relative">
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute top-2 right-2 p-1.5 text-text-light hover:text-primary transition-colors hover:bg-background rounded-full"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>

                <h3 className="text-xl font-bold text-text mb-2">Message Sent!</h3>
                <p className="text-sm text-text-light mb-4 leading-relaxed">
                  Thank you for reaching out. I'll get back to you soon!
                </p>

                <button
                  onClick={() => setShowModal(false)}
                  className="self-start px-4 py-2 text-sm bg-primary text-white font-medium rounded-lg hover:bg-primary-light transition-colors shadow-md hover:shadow-primary/40"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}



        {showDownloadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => { if (downloadReady) setShowDownloadModal(false); }}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="relative flex flex-col items-center justify-center p-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Transparent background container for the GIF */}
              {!downloadReady ? (
                <>
                  <div className="w-80 h-80 relative">
                    <img
                      src={cvDownloadGif}
                      alt="npm install my-resume"
                      className="w-full h-full object-contain drop-shadow-2xl"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <h3 className="text-2xl font-bold text-white mb-1 shadow-black drop-shadow-md">npm install @nyarnyar/resume</h3>
                    <p className="text-white/80 text-sm">Shipping skills to your device…</p>
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-background-alt p-8 rounded-2xl shadow-2xl border border-primary/30 flex flex-col items-center max-w-sm w-full"
                >
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6 text-primary">
                    <Download size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-text mb-2">Resume Ready!</h3>
                  <p className="text-text-light text-center mb-6">
                    Your custom resume package has been built successfully.
                  </p>
                  <button
                    onClick={triggerDownload}
                    className="w-full py-3 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-primary-light hover:shadow-primary/40 transition-all transform hover:scale-[1.02] active:scale-95"
                  >
                    Save PDF
                  </button>
                  <button
                    onClick={() => setShowDownloadModal(false)}
                    className="mt-4 text-sm text-text-light hover:text-text transition-colors"
                  >
                    Cancel
                  </button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;