import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { HamburgerMenuOverlay } from './lightswind/hamburger-menu-overlay';
import { DynamicNavigation } from './lightswind/dynamic-navigation';

const Navbar: React.FC = () => {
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
          buttonColor="#10B981"
          overlayBackground="#0f172a"
          textColor="#f1f5f9"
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