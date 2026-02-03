import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Award, Star, Sparkles, Medal, X, ExternalLink } from 'lucide-react';

// Import Trophy Images
import creativeAwardImg from '../assets/Trophys/Creative Award.png';
import firstPrizeImg from '../assets/Trophys/First Prize.png';
import peopleChoiceImg from '../assets/Trophys/People Choice Award.png';
import thirdPrizeImg from '../assets/Trophys/Third Prize.png';

interface TrophyItem {
  id: number;
  title: string;
  event: string;
  project?: string;
  image: string;
  description: string;
}

interface CertificateItem {
  id: number;
  title: string;
  event: string;
  project?: string;
}

const Achievements: React.FC = () => {
  const [selectedTrophy, setSelectedTrophy] = useState<TrophyItem | null>(null);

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
      image: thirdPrizeImg,
      description: 'Achieved 3rd position in the competitive coding hackathon. Demonstrated rapid problem-solving skills and efficient algorithm implementation under time pressure.'
    }
  ];

  const certificates: CertificateItem[] = [
    {
      id: 1,
      title: 'Creative Award',
      event: 'Mandalay Engineering Festival 2024',
      project: 'Robopianody Project'
    },
    {
      id: 2,
      title: 'First Prize',
      event: 'MIIT Project Show 2024',
      project: 'Robopianody Project'
    },
    {
      id: 3,
      title: 'People Choice Award',
      event: 'MIIT Project Show 2024',
      project: 'Robopianody Project'
    },
    {
      id: 4,
      title: 'Third Prize',
      event: 'MIIT Code Mutant 2024'
    },
    {
      id: 5,
      title: 'Show Project',
      event: 'Myanmar Engineering Festival 2024',
      project: 'Robopianody Project'
    },
    {
      id: 6,
      title: 'Hackathon',
      event: 'Myanmar Engineering Festival 2024'
    },
    {
      id: 7,
      title: 'Show Project',
      event: 'Myanmar Science Festival 2025',
      project: 'Lotus Shrine Project'
    },
    {
      id: 8,
      title: 'Show Project',
      event: '100th year celebration of Mandalay University',
      project: 'Lotus Shrine Project'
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
                <h3 className="text-xl font-bold text-text/90">Hall of Certificates</h3>
                <p className="text-xs text-text-light/60">Selected Works & Recognition</p>
              </div>
            </div>

            {/* Wall Grid with Perspective */}
            <div
              className="grid grid-cols-2 lg:grid-cols-3 gap-6 p-8"
              style={{ transform: 'rotateY(2deg)' }}
            >
              {certificates.map((cert, index) => (
                <CertificateFrame key={cert.id} item={cert} index={index} />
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
                    {trophies.slice(0, 2).map((trophy, i) => (
                      <CupboardItem
                        key={trophy.id}
                        trophy={trophy}
                        index={i}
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
                    {trophies.slice(2, 4).map((trophy, i) => (
                      <CupboardItem
                        key={trophy.id}
                        trophy={trophy}
                        index={i + 2}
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
    </section>
  );
};

// --- Sub Components ---

const CupboardItem = ({ trophy, index, onClick }: { trophy: TrophyItem, index: number, onClick: () => void }) => {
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

const CertificateFrame = ({ item, index }: { item: CertificateItem, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, rotateX: 10, y: 20 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative cursor-pointer"
    >
      {/* Dark Frame Container */}
      <div className="aspect-[1.4/1] relative bg-[#1a1c1b] rounded-sm shadow-[0_4px_10px_-2px_rgba(0,0,0,0.8)] transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_20px_40px_-5px_rgba(16,185,129,0.2)] group-hover:z-10 ring-1 ring-white/10 group-hover:ring-primary/40">

        {/* Inner Bevel/Matting (Darker) */}
        <div className="absolute inset-2 bg-[#000] border border-white/5 shadow-inner flex flex-col items-center justify-center p-3 text-center overflow-hidden">

          {/* The Certificate Paper (Slightly smaller, centered) */}
          <div className="w-full h-full bg-[#e8e6e1] relative flex flex-col items-center justify-between py-2 px-1 shadow-md">
            {/* Paper Texture */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-40 mix-blend-multiply pointer-events-none"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center w-full">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mb-1 border border-primary/20">
                <Medal className="w-3 h-3 text-primary/80" />
              </div>

              <div className="space-y-0.5">
                <h4 className="text-[8px] uppercase tracking-widest text-neutral-600 font-serif">Certificate of Achievement</h4>
                <h3 className="text-[10px] font-bold text-neutral-900 font-serif leading-tight px-1">{item.title}</h3>
              </div>

              <div className="w-12 h-px bg-neutral-300 my-1"></div>

              <p className="text-[8px] text-neutral-600 font-serif italic max-w-full line-clamp-2 px-2">
                {item.event}
              </p>
            </div>

            {/* Fake Signature & Seal */}
            <div className="relative z-10 w-full flex justify-between items-end px-2 mt-auto">
              <div className="w-8 h-1.5 opacity-40 bg-neutral-800/20 rounded-full"></div>
              <div className="w-4 h-4 rounded-full border border-primary/30 opacity-50 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary/20"></div>
              </div>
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
