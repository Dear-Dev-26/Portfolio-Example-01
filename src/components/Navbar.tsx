import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { motion } from 'framer-motion';
import { Button } from './lightswind/button';
import { HamburgerMenuOverlay } from './lightswind/hamburger-menu-overlay';
import { DynamicNavigation } from './lightswind/dynamic-navigation';

const Navbar: React.FC = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const hamburgerRef = useRef<any>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      
      // Get all sections
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 100; // Offset for navbar height
      
      // Find the current section
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'achievements', label: 'Achievements', href: '#achievements' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  // Custom scroll function for smooth navigation
  const scrollToSection = (href: string) => {
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80, // Adjust for navbar height
        behavior: 'smooth'
      });
    }
  };

  // Custom click handler for desktop navigation
  const handleDesktopNavClick = (id: string, href: string) => {
    scrollToSection(href);
  };

  // Custom click handler for mobile navigation
  const handleMobileNavClick = (href: string) => {
    scrollToSection(href);
  };

  return (
    <>
      <motion.nav
        className={`fixed w-full z-100 transition-all duration-300 ${
          isScrolled
            ? 'bg-background-alt/80 backdrop-blur-sm py-2 shadow-sm border-b border-border'
            : 'bg-transparent py-4'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Center the navigation */}
          <div className="flex-grow flex justify-center">
            {/* Desktop Navigation - Using Lightswind Dynamic Navigation */}
            <div className="hidden md:flex">
              <DynamicNavigation 
                links={navItems}
                className="space-x-8"
                backgroundColor="bg-transparent"
                textColor="text-text-light"
                highlightColor="bg-primary/20"
                activeLink={activeSection}
                onLinkClick={(id) => {
                  const item = navItems.find(item => item.id === id);
                  if (item) {
                    handleDesktopNavClick(id, item.href);
                  }
                }}
              />
            </div>
          </div>

          {/* Dark Mode Toggle */}
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-border text-text hover:bg-primary hover:text-white transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu - Using Lightswind Hamburger Menu Overlay */}
      {/* Only visible on mobile devices */}
      <div className="md:hidden">
        <HamburgerMenuOverlay
          items={navItems.map(item => ({ 
            label: item.label, 
            onClick: () => handleMobileNavClick(item.href)
          }))}
          buttonTop="20px"
          buttonLeft="calc(100% - 60px)"
          buttonSize="md"
          buttonColor={darkMode ? "#10B981" : "#059669"}
          overlayBackground={darkMode ? "#0f172a" : "#F8FFF9"}
          textColor={darkMode ? "#f1f5f9" : "#143D2E"}
          fontSize="lg"
          fontWeight="medium"
          animationDuration={0.5}
          staggerDelay={0.05}
          menuAlignment="center"
          enableBlur={true}
          zIndex={1000}
          onClose={() => {}}
          onOpen={() => {}}
        />
      </div>
    </>
  );
};

export default Navbar;