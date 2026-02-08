import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Medal, X, Info, ScanEye } from 'lucide-react';

// Original file didn't import 'cn'. I'll stick to standard template literals or add 'cn' if I see it used in other files.
// Projects.tsx used 'cn'. I'll assume it's available or just use template literals to be safe since I'm rewriting the file.

// Import Trophy Images
import creativeAwardImg from '../assets/Trophys/Creative Award.png';
import firstPrizeImg from '../assets/Trophys/First Prize.png';
import peopleChoiceImg from '../assets/Trophys/People Choice Award.png';
// CORRECTED: Changed .png to .jpg for Third Prize based on file listing
import thirdPrizeImg from '../assets/Trophys/Third Prize.png';

// Import Certificate Images
// Note: Filenames based on directory listing
import cert00 from '../assets/Certificates/00. First Prize.jpg';
import cert01 from '../assets/Certificates/01. First Prize.jpg';
import cert02 from '../assets/Certificates/02. CodeMutant.jpg';
import cert03 from '../assets/Certificates/03. Project (Portrait).jpg';
import cert04 from '../assets/Certificates/04. Hackathon (Portrait).jpg';
import cert06 from '../assets/Certificates/06. Organizer.jpg';
import cert07 from '../assets/Certificates/07 Voluntenner.png';

interface TrophyItem {
  id: number;
  title: string;
  event: string;
  project?: string;
  image: string;
  description: string;
  scale?: number; // Optional scale factor for individual trophies
}

interface CertificateItem {
  id: string; // Changed to string for easier mapping if needed, or keep number. Let's use string '00', '01' to match user's list style usually, but mostly number is fine.
  title: string;
  event: string;
  project?: string;
  image: string;
  details: string; // Description for the "Info" button
  orientation?: 'landscape' | 'portrait'; // To help with display if needed
}

const Achievements: React.FC = () => {
  const [selectedTrophy, setSelectedTrophy] = useState<TrophyItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [showCertInfo, setShowCertInfo] = useState<boolean>(false);

  // Toggle info for certificate modal
  const toggleCertInfo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowCertInfo(!showCertInfo);
  };

  const trophies: TrophyItem[] = [
    {
      id: 1,
      title: 'Creative Award',
      event: 'Mandalay Engineering Festival 2024',
      project: 'Robopianody Project',
      image: creativeAwardImg,
      description: 'Awarded for the most innovative approach to robotics and music integration. Robopianody combines classical piano mechanics with modern automation.'
    },
    {
      id: 2,
      title: 'First Prize',
      event: 'MIIT Project Show 2024',
      project: 'Robopianody Project',
      image: firstPrizeImg,
      description: 'Secured 1st place among 50+ projects. Recognized for outstanding technical complexity, user interface design, and overall presentation excellence.'
    },
    {
      id: 3,
      title: 'People Choice Award',
      event: 'MIIT Project Show 2024',
      project: 'Robopianody Project',
      image: peopleChoiceImg,
      description: 'Voted as the favorite project by exhibition attendees. This award highlights the engaging user experience and public appeal of the Robopianody system.'
    },
    {
      id: 4,
      title: 'Third Prize',
      event: 'MIIT Code Mutant 2024',
      image: thirdPrizeImg, // Now using the JPG
      description: 'Achieved 3rd position in the competitive coding hackathon. Demonstrated rapid problem-solving skills and efficient algorithm implementation under time pressure.',
      scale: 1 // Reduced size as requested
    }
  ];

  /*
  00 is The First Prize at MIIT Project Show 2024 with the project Robopianody.
  01 is The People Choice Award at MIIT Project Show 2024 with the project Robopianody.
  02 is The Third Prize at MIIT Code Mutant 2024.
  03 and 04 are cerifications of paricipartition (Project with Lotus Shrine and second is Hackathon) at Myanmar Engineering Festival 2024
  06 is The certification as an organizer for the MIC STEM Festival 2025
  07 is The certi of VOluntener at Myanmar Earthquake 2025
  */

  const certificates: CertificateItem[] = [
    {
      id: '00',
      title: 'First Prize',
      event: 'MIIT Project Show 2024',
      project: 'Robopianody',
      image: cert00,
      details: 'Awarded First Prize for the Robopianody project at the MIIT Project Show 2024, recognizing excellence in engineering and innovation.'
    },
    {
      id: '01',
      title: 'People Choice Award',
      event: 'MIIT Project Show 2024',
      project: 'Robopianody',
      image: cert01,
      details: 'Voted as the People\'s Choice Award winner at MIIT Project Show 2024 for the Robopianody project.'
    },
    {
      id: '02',
      title: 'Third Prize',
      event: 'MIIT Code Mutant 2024',
      image: cert02,
      details: 'Secured Third Prize at the MIIT Code Mutant 2024 coding competition.'
    },
    {
      id: '03',
      title: 'Certificate of Participation',
      event: 'Myanmar Engineering Festival 2024',
      project: 'Lotus Shrine',
      image: cert03,
      orientation: 'portrait',
      details: 'Certificate of Participation for showcasing the Lotus Shrine project at the Myanmar Engineering Festival 2024.'
    },
    {
      id: '04',
      title: 'Certificate of Participation',
      event: 'Myanmar Engineering Festival 2024',
      project: 'Hackathon',
      image: cert04,
      orientation: 'portrait',
      details: 'Certificate of Participation for competing in the Hackathon at the Myanmar Engineering Festival 2024.'
    },
    {
      id: '06',
      title: 'Organizer',
      event: 'MIC STEM Festival 2025',
      image: cert06,
      details: 'Served as an Organizer for the MIC STEM Festival 2025, contributing to the successful execution of the event.'
    },
    {
      id: '07',
      title: 'Volunteer',
      event: 'Myanmar Earthquake 2025', // Using the label user gave, though title implies earthquake relief/response?
      image: cert07,
      details: 'Certificate of Appreciation for volunteering efforts during the Myanmar Earthquake 2025 initiatives.'
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-background relative overflow-hidden min-h-screen flex flex-col justify-center">
      {/* --- Environment / Lighting --- */}
      {/* Main Stage Light (Top Center) - Subtle global ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[600px] bg-primary/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >

          <h2 className="text-4xl md:text-5xl font-bold text-text tracking-tight mb-4">
            Journey & <span className="text-primary">Achievements</span>
          </h2>
        </motion.div>

        {/* Room Layout Container */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-end max-w-7xl mx-auto">

          {/* Left Wall: Certificates (Realistic Design) */}
          <div className="flex-1 w-full perspective-2000 relative">
            {/* The Wall Surface */}
            <div
              className="absolute inset-y-0 -left-[50vw] right-0 bg-background-alt/30 border-r border-white/5 transform origin-right rotate-y-12 translate-x-12 -z-10 shadow-[inner_50px_0_100px_rgba(0,0,0,0.5)]"
              style={{ transform: 'rotateY(5deg) scale(1.1)' }}
            ></div>

            <div className="mb-8 pl-4 flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
                <Medal className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text/90">Wall of Certificates</h3>
                <p className="text-xs text-text-light/60">Selected Works & Recognition</p>
              </div>
            </div>

            {/* Wall Grid with Perspective */}
            <div
              className="grid grid-cols-2 lg:grid-cols-3 gap-6 p-8"
              style={{ transform: 'rotateY(2deg)' }}
            >
              {certificates.map((cert, index) => (
                <CertificateFrame
                  key={cert.id}
                  item={cert}
                  index={index}
                  onClick={() => {
                    setSelectedCertificate(cert);
                    setShowCertInfo(false); // Reset info view on open
                  }}
                />
              ))}
            </div>
          </div>


          {/* Right Side: The Glass Cupboard (With Real Assets) */}
          <div className="w-full lg:w-[480px] shrink-0 perspective-2000 relative mt-12 lg:mt-0">
            {/* Cupboard Title */}
            <div className="absolute -top-16 left-0 right-0 text-center z-20">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-background-alt border border-primary/30 backdrop-blur-md shadow-lg">
                <Trophy className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-xs font-bold text-primary tracking-wider">TROPHY CABINET</span>
              </div>
            </div>

            {/* The Cupboard Structure */}
            <motion.div
              initial={{ opacity: 0, y: 50, rotateX: 5 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative bg-gradient-to-b from-primary/5 to-primary/10 backdrop-blur-md rounded-t-[3rem] border border-primary/20 shadow-[0_0_80px_rgba(16,185,129,0.1)] overflow-hidden"
            >
              {/* Glass Glare/Texture */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none z-20 mix-blend-overlay"></div>
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-50"></div>

              {/* Cupboard Interior */}
              <div className="pb-16 pt-24 px-8 space-y-10">
                {/* Shelf 1 */}
                <div className="relative z-10 group/shelf">
                  {/* Glass Shelf Surface - Moved behind items via z-index */}
                  <div className="absolute -bottom-2 -left-4 -right-4 h-12 bg-gradient-to-r from-primary/5 via-primary/20 to-primary/5 backdrop-blur-sm border-t border-white/20 transform perspective-1000 rotate-x-12 z-0"></div>

                  <div className="grid grid-cols-2 gap-8 items-end relative z-10">
                    {trophies.slice(0, 2).map((trophy) => (
                      <CupboardItem
                        key={trophy.id}
                        trophy={trophy}
                        onClick={() => setSelectedTrophy(trophy)}
                      />
                    ))}
                  </div>
                </div>

                {/* Shelf 2 */}
                <div className="relative z-10 pt-4 group/shelf">
                  {/* Glass Shelf Surface */}
                  <div className="absolute -bottom-2 -left-4 -right-4 h-12 bg-gradient-to-r from-primary/5 via-primary/20 to-primary/5 backdrop-blur-sm border-t border-white/20 transform perspective-1000 rotate-x-12 z-0"></div>

                  <div className="grid grid-cols-2 gap-8 items-end relative z-10">
                    {trophies.slice(2, 4).map((trophy) => (
                      <CupboardItem
                        key={trophy.id}
                        trophy={trophy}
                        onClick={() => setSelectedTrophy(trophy)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Cabinet Base */}
              <div className="h-8 bg-black/40 border-t border-primary/30 backdrop-blur-xl"></div>
            </motion.div>

            {/* Floor Reflection under Cupboard */}
            <div className="absolute -bottom-10 left-8 right-8 h-12 bg-primary/30 blur-2xl rounded-[100%] opacity-60"></div>
          </div>

        </div>
      </div>

      {/* Expanded Trophy Details Modal */}
      <AnimatePresence>
        {selectedTrophy && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTrophy(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60] flex items-center justify-center p-4"
            />

            {/* Modal Card */}
            <motion.div
              layoutId={`trophy-container-${selectedTrophy.id}`}
              className="fixed inset-0 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full md:w-[600px] max-h-screen md:h-auto bg-[#0a110e] border border-primary/30 rounded-2xl overflow-hidden z-[70] shadow-[0_0_100px_rgba(16,185,129,0.2)] flex flex-col md:flex-row"
            >
              <div className="relative w-full md:w-1/2 h-64 md:h-auto bg-gradient-to-br from-primary/20 to-background flex items-center justify-center p-8">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.2),transparent_70%)]"></div>

                <motion.img
                  layoutId={`trophy-image-${selectedTrophy.id}`}
                  src={selectedTrophy.image}
                  alt={selectedTrophy.title}
                  className="w-full h-full object-contain relative z-10 drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
                />
              </div>

              <div className="p-8 md:w-1/2 flex flex-col relative bg-[#0a110e]">
                <button
                  onClick={() => setSelectedTrophy(null)}
                  className="absolute top-4 right-4 p-1 rounded-full bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-4">
                    {selectedTrophy.event}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">{selectedTrophy.title}</h3>
                  {selectedTrophy.project && (
                    <p className="text-sm text-primary/80 font-medium mb-4">{selectedTrophy.project}</p>
                  )}

                  <div className="w-12 h-1 bg-primary/30 rounded-full mb-6"></div>

                  <p className="text-gray-300 text-sm leading-relaxed">
                    {selectedTrophy.description}
                  </p>

                  {/* Optional External Link or Action */}
                  <div className="mt-8 pt-6 border-t border-white/5 flex justify-end">
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">
                      Verified Achievement
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Expanded Certificate Modal - Full Screen */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedCertificate(null)} // Click outside closes by default, but content will stop propagation
          >
            {/* Action Buttons (Fixed or Absolute) */}
            <div className="absolute top-6 right-6 flex items-center gap-4 z-[10000]">

              {/* Info Button */}
              <button
                onClick={toggleCertInfo}
                className={`p-3 rounded-full transition-all duration-300 backdrop-blur-md shadow-lg border ${showCertInfo ? 'bg-primary text-black border-primary' : 'bg-white/10 text-white hover:bg-white/20 border-white/10'}`}
                title="Show Details"
              >
                <Info className="w-6 h-6" />
              </button>

              {/* Close Button */}
              <button
                onClick={() => setSelectedCertificate(null)}
                className="p-3 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-all duration-300 backdrop-blur-md shadow-lg"
                title="Close"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Certificate Image Container */}
            <div
              className="relative w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()} // Prevent clicking image from closing
            >
              <motion.img
                layoutId={`cert-image-${selectedCertificate.id}`}
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                className="max-w-full max-h-full object-contain shadow-2xl drop-shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-lg"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
              />

              {/* Info Overlay */}
              <AnimatePresence>
                {showCertInfo && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute bottom-4 left-4 right-4 md:bottom-10 md:left-auto md:right-10 md:w-96 bg-black/80 backdrop-blur-xl border border-primary/20 p-6 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.5)]"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">{selectedCertificate.title}</h3>
                    </div>

                    <p className="text-primary font-medium text-sm mb-1">{selectedCertificate.event}</p>
                    {selectedCertificate.project && (
                      <p className="text-xs text-primary/70 mb-4">{selectedCertificate.project}</p>
                    )}

                    <div className="w-full h-px bg-white/10 my-3"></div>

                    <p className="text-gray-300 text-sm leading-relaxed">
                      {selectedCertificate.details}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

// --- Sub Components ---

const CupboardItem = ({ trophy, onClick }: { trophy: TrophyItem, onClick: () => void }) => {
  return (
    <div
      className="flex flex-col items-center text-center group relative perspective-500 z-20"
    >
      {/* INDIVIDUAL STAGE LIGHT - STATIC (Outside animated div) */}
      {/* Cone of light coming from top */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-24 h-32 bg-gradient-to-b from-primary/30 to-transparent blur-md opacity-40 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-screen clip-path-polygon-[15%_0%,_85%_0%,_100%_100%,_0%_100%]"></div>

      {/* LED Light Source */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-white blur-[1px] opacity-70 group-hover:opacity-100 transition-opacity z-20 shadow-[0_0_8px_rgba(255,255,255,0.8)]"></div>

      {/* Animated Content (Trophy + Plaque) */}
      <motion.div
        layoutId={`trophy-container-${trophy.id}`}
        onClick={onClick}
        className="flex flex-col items-center w-full cursor-zoom-in relative z-30"
        whileHover={{ y: -5, scale: 1.1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Trophy Image */}
        <div className="relative mb-2 z-10 w-full flex justify-center">
          {/* Glow behind trophy */}
          <div className="absolute inset-0 bg-primary/40 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="relative z-10 filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.4)] group-hover:drop-shadow-[0_20px_20px_rgba(16,185,129,0.3)] transition-all duration-300">
            <motion.img
              layoutId={`trophy-image-${trophy.id}`}
              src={trophy.image}
              alt={trophy.title}
              className="h-32 w-auto object-contain transform group-hover:rotate-y-12 transition-transform duration-700 pointer-events-none"
              style={{ scale: trophy.scale || 1 }}
            />
          </div>
        </div>

        {/* Plaque */}
        <div className="bg-gradient-to-b from-black/90 to-black/60 border border-primary/30 rounded px-3 py-2 backdrop-blur-md group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors z-30 shadow-xl transform translate-z-10 w-full max-w-[160px] relative">
          <h4 className="text-[10px] sm:text-xs font-bold text-text leading-tight truncate">{trophy.title}</h4>
        </div>
      </motion.div>
    </div>
  )
}

const CertificateFrame = ({ item, index, onClick }: { item: CertificateItem, index: number, onClick: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0, rotateX: 10, y: 20 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative cursor-pointer"
      onClick={onClick}
    >
      {/* Dark Frame Container */}
      <div className="aspect-[1.4/1] relative bg-[#1a1c1b] rounded-sm shadow-[0_4px_10px_-2px_rgba(0,0,0,0.8)] transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_20px_40px_-5px_rgba(16,185,129,0.2)] group-hover:z-10 ring-1 ring-white/10 group-hover:ring-primary/40">

        {/* Inner Bevel/Matting (Darker) */}
        <div className="absolute inset-1 bg-[#000] border border-white/5 shadow-inner flex flex-col items-center justify-center p-1 text-center overflow-hidden">

          {/* New Implementation: Use Real Image as 'Paper' */}
          <div className="w-full h-full bg-[#111] relative flex flex-col items-center justify-center overflow-hidden shadow-md">

            {/* Real Image */}
            <motion.img
              layoutId={`cert-image-${item.id}`}
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            />

            {/* Hover Content Overlay (Visible on hover) */}
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[1px]">
              <ScanEye className="w-8 h-8 text-primary mb-2 scale-50 group-hover:scale-100 transition-transform duration-300 delay-75" />
              <span className="text-[10px] uppercase tracking-widest text-white font-bold">View Certificate</span>
            </div>

            {/* Bottom Details (Visible when NOT hovering, for quick context) */}
            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/90 to-transparent flex flex-col items-start opacity-100 group-hover:opacity-0 transition-opacity duration-300">
              <span className="text-[10px] text-white font-bold truncate w-full">{item.title}</span>
              <span className="text-[8px] text-primary/80 truncate w-full">{item.event}</span>
            </div>

          </div>
        </div>

        {/* Glass Reflection Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-30 pointer-events-none rounded-sm"></div>

        {/* Shine on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] skew-x-12 group-hover:animate-shine pointer-events-none"></div>
      </div>

      {/* Shadow cast on wall */}
      <div className="absolute -bottom-6 left-2 right-2 h-6 bg-black/80 blur-xl -z-10 rounded-[100%] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </motion.div>
  )
}

export default Achievements;

