import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { FiDownload, FiMail, FiGithub, FiLinkedin, FiMenu, FiX } from 'react-icons/fi';
import { TypeAnimation } from 'react-type-animation';
import { useState, useRef, useEffect } from 'react';
import Skills from './Skills';
import ProjectsOverview from './ProjectsOverview';
import Certifications from './Certifications';
import Events from './Events';
import Contact from './Contact';
import About from './About'; // Make sure About is imported
import { Meteors } from "@/components/magicui/meteors";
import { TextAnimate } from "@/components/magicui/text-animate";
import Experience from './Experience';

// --- Easing and Smooth Scroll Functions (Paste from above or import) ---
function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}
function smoothScrollTo(elementId, duration = 1000, offset = 0) {
  const targetElement = document.getElementById(elementId);
  if (!targetElement) {
    console.warn(`Element with id "${elementId}" not found.`);
    return;
  }
  // Calculate offset based on fixed navbar height if necessary
  const navElement = document.querySelector('nav'); // Adjust selector if needed
  const navHeight = navElement ? navElement.offsetHeight : 0;
  const effectiveOffset = offset + navHeight;

  const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - effectiveOffset;
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime = null;

  function animationStep(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const easedProgress = easeInOutQuad(progress);
    window.scrollTo(0, startPosition + distance * easedProgress);
    if (timeElapsed < duration) {
      requestAnimationFrame(animationStep);
    }
  }
  requestAnimationFrame(animationStep);
}
// --- End of Scroll Functions ---


const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isLaunched, setIsLaunched] = useState(false);
  // Renamed state variable to reflect the new target (About)
  const [isAboutSectionVisible, setIsAboutSectionVisible] = useState(false);

  const rocketControls = useAnimation();
  // const contentControls = useAnimation(); // Keep if used elsewhere, otherwise can remove
  const rocketRef = useRef(null);
  const heroRef = useRef(null);
  // Keep skillsRef for navigation, but not for the rocket animation trigger
  const skillsRef = useRef(null);
  // Add ref for the About section
  const aboutRef = useRef(null);


  // Constants for animation timing (SCROLL_DURATION might need adjustment for new target)
  const SCROLL_DURATION = 2000; // ms - Adjusted duration for scroll
  // const ROCKET_TRAVEL_DISTANCE_FACTOR = 1.8; // This is no longer directly used with smoothScrollTo

  const navItems = [
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Certifications', id: 'certifications' },
    { name: 'Experience', id: 'experience' },
    { name: 'Events', id: 'events' },
    { name: 'Contact', id: 'contact' },
  ];

  // --- Animation Logic ---

  // 1. Initial Wiggle Animation Effect (Faster, starts immediately - Unchanged from previous)
  useEffect(() => {
    let intervalId;
    if (!isLaunched) {
      rocketControls.set({ x: 100, y: -50, opacity: 1, rotate: 0, scale: 1 });
      const startWiggle = () => {
        rocketControls.start({
          x: [100, 105, 95, 105, 95, 100],
          rotate: [0, 2, -2, 0],
          transition: { duration: 1.5, ease: "easeInOut" }
        });
      };
      startWiggle(); // Start immediately
      intervalId = setInterval(startWiggle, 2500); // Faster interval
    }
    return () => { if (intervalId) clearInterval(intervalId); };
  }, [isLaunched, rocketControls]);


  // 2. Handle Rocket Click - Start Launch Sequence
  const handleRocketClick = async () => {
    if (isLaunched) return;
    setIsLaunched(true);

    // 1. First move the rocket slightly down
    await rocketControls.start({
      y: 100, // Move down 100px
      transition: { duration: 0.5 }
    });

    // 2. Then start scrolling the page to the About section
    smoothScrollTo('about', SCROLL_DURATION);

    // Note: The rocket will continue its initial downward movement until stopped by the final animation trigger
  };


  // 3. Intersection Observer for About Section (Changed target)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Trigger only if intersecting AND launch sequence started
        if (entry.isIntersecting && isLaunched) {
          console.log("About section visible, setting flag for final animation.");
          // Use the new state variable
          setIsAboutSectionVisible(true);
          observer.unobserve(entry.target); // Stop observing
        }
      },
      {
        // Adjust threshold if needed (e.g., 0.3 to trigger when 30% visible)
        threshold: 0.1,
      }
    );

    // Observe the About section ref
    const currentAboutRef = aboutRef.current;
    if (currentAboutRef) {
      observer.observe(currentAboutRef);
    }

    return () => {
      if (currentAboutRef) {
        observer.unobserve(currentAboutRef);
      }
    };
    // Re-run observer setup if isLaunched changes or aboutRef changes
  }, [isLaunched, aboutRef]);


  // 4. Trigger Final Animation when About section becomes visible (Changed dependency)
  useEffect(() => {
    // Only run if the About section has become visible *after* launch
    if (isAboutSectionVisible) {

      const finalAnimation = async () => {
        console.log("Stopping downward animation and starting final swirl/disappear.");

        // --- IMPORTANT: Stop the ongoing downward animation ---
        // This stops the animation started by handleRocketClick's sequential start
        rocketControls.stop();

        // Get the rocket's position *just before* the final animation
        const rocketElement = rocketRef.current;
        // Fallback estimate assumes rocket is somewhat near the bottom of the hero section
        const currentY = rocketElement ? rocketElement.getBoundingClientRect().top : window.innerHeight * 0.8;
        const currentX = rocketElement ? rocketElement.getBoundingClientRect().left : window.innerWidth * 0.75;


        try {
          // Swirl, Shrink, and Fly Off (starts from current position)
          await rocketControls.start({
            // Use 'left' and 'top' from getBoundingClientRect for more accurate current position
            x: [currentX, currentX + 30, currentX - 30, currentX], // Swirl horizontally
            y: [currentY, currentY - 50], // Move slightly up during swirl
            rotate: 360 * 2, // Swirl twice
            scale: 0,        // Shrink
            opacity: 0.5,     // Start fading
            transition: { duration: 1.5, ease: "circOut" }
          });

          // Final fly off
          await rocketControls.start({
            opacity: 0,
            y: -1000,      // Fly up off screen
            scale: 0,
            rotate: 720, // Keep final rotation if start was relative
            transition: { duration: 0.5 }
          });
          console.log("Final animation complete.");

        } catch (error) {
          console.error("Error during final rocket animation:", error);
        }
      };

      finalAnimation();
    }
    // Depend on the new visibility state and controls
  }, [isAboutSectionVisible, rocketControls]);


  // --- JSX Structure (Mostly Unchanged) ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      {/* Navigation Bar */}
      <Meteors meteorColor="bg-gradient-to-r from-indigo-600 to-blue-600" tailColor="bg-gradient-to-r from-indigo-400 to-transparent" />
      <motion.nav /* ... Nav attributes ... */ className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        {/* ... Nav Content ... */}
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <motion.a href="#" whileHover={{ scale: 1.05 }} className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Abhishek</motion.a>
          {/* Use smoothScrollTo for internal links */}
          <div className="hidden md:flex space-x-8">{navItems.map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault(); // Prevent default hash link behavior
                smoothScrollTo(item.id, 800); // Use smooth scroll with a typical duration
              }}
              whileHover={{ scale: 1.05, color: '#a78bfa' }}
              className="text-gray-300 hover:text-purple-300 transition-colors"
            >
              {item.name}
            </motion.a>
          ))}</div>
          <button className="md:hidden text-gray-300 focus:outline-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}</button>
        </div>
        <AnimatePresence>{isMenuOpen && (<motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-gray-800/95"><div className="container mx-auto px-6 py-4 flex flex-col space-y-4">{navItems.map((item) => (<motion.a key={item.id} href={`#${item.id}`} whileTap={{ scale: 0.95 }} className="text-gray-300 hover:text-purple-300 py-2 border-b border-gray-700" onClick={() => { smoothScrollTo(item.id, 800); setIsMenuOpen(false);}}>{item.name}</motion.a>))}</div></motion.div>)}</AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" ref={heroRef} className="pt-24 pb-16 px-6 min-h-[90vh] flex items-center ml-16 mr-16 relative overflow-hidden">
        {/* Rocket Animation */}
        <motion.div ref={rocketRef} className="fixed right-1/4 top-1/2 z-40 cursor-pointer" animate={rocketControls} style={{ originX: "50%", originY: "50%" }} onHoverStart={() => !isLaunched && setIsHovered(true)} onHoverEnd={() => setIsHovered(false)} onClick={handleRocketClick} whileTap={!isLaunched ? { scale: 0.9 } : {}}>
          {/* Rocket SVG */}
          <svg width="100" height="160" viewBox="0 0 120 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform rotate-180">
             {/* Flame animation tied to !isLaunched */}
            <motion.g animate={!isLaunched ? { scaleY: [1, 1.2, 0.9, 1.1, 1], opacity: [0.7, 0.9, 0.7, 0.8, 0.7] } : { scaleY: 0, opacity: 0 }} transition={!isLaunched ? { repeat: Infinity, duration: 0.5 } : { duration: 0.1 }}>
              <path d="M45 150 L55 180 L60 160 L65 180 L75 150" fill="url(#fireGradient)" />
            </motion.g>
            {/* Rocket Body */}
            <ellipse cx="60" cy="80" rx="40" ry="80" fill="url(#bodyGradient)" />
            {/* Window/Cockpit */}
            <circle cx="60" cy="65" r="25" fill="#1e293b" />
            <circle cx="60" cy="65" r="20" fill="url(#windowGradient)" />
            {/* Fins */}
            <path d="M20 100 L20 140 L50 120 Z" fill="#6366f1" />
            <path d="M100 100 L100 140 L70 120 Z" fill="#6366f1" />
            {/* Gradients */}
            <defs>
              <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
              <linearGradient id="windowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
              <linearGradient id="fireGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f87171" />
                <stop offset="50%" stopColor="#fb923c" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
            </defs>
          </svg>
          {/* Tooltip */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: isHovered && !isLaunched ? 1 : 0, y: isHovered && !isLaunched ? 0 : 20 }} transition={{ duration: 0.2 }} className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-gray-800 text-white px-3 py-1 rounded-md text-sm whitespace-nowrap">Take a ride!</motion.div>
        </motion.div>

        {/* Text Content */}
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="md:w-1/2 mb-12 md:mb-0 z-10">
          {/* ... h1, TypeAnimation, p, buttons ... */}
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Hi, I'm <br></br><TextAnimate animation="slideRight">Abhishek Kumar Yadav</TextAnimate></h1>
          <div className="text-2xl md:text-3xl font-medium mb-6 h-12"><TypeAnimation sequence={['Full Stack Developer', 1000, 'AI/ML Enthusiast', 1000, 'Competitive Programmer', 1000,]} wrapper="span" speed={50} repeat={Infinity} /></div>
          <p className="text-gray-300 mb-8 text-lg">I build intelligent web solutions combining cutting-edge technologies with user-centered design. Currently pursuing Computer Science at LPU.</p>
          <div className="flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              onClick={(e) => {
                e.preventDefault(); // Prevent default hash link behavior
                smoothScrollTo('contact', 800); // Use smooth scroll
              }}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-medium shadow-lg">Contact Me</motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="/resume.pdf" download className="px-8 py-3 border border-gray-600 rounded-lg font-medium flex items-center gap-2"><FiDownload /> Resume</motion.a>
          </div>
        </motion.div>
      </section>

      {/* Rest of the sections */}
      {/* Attach the aboutRef and id to the About section wrapper */}
      <div ref={aboutRef} id="about" className="scroll-mt-16"> {/* scroll-mt helps offset for fixed nav */}
         <About />
      </div>

      {/* skillsRef and id="skills" remain for navigation links */}
      <div ref={skillsRef} id="skills" className="scroll-mt-16"> {/* scroll-mt helps offset for fixed nav */}
        <Skills />
      </div>

      <ProjectsOverview />
      <Certifications />
      <Experience />
      <Events />
      <Contact />

      {/* Social Links */}
      <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="fixed left-4 bottom-4 md:left-6 md:bottom-6 hidden md:flex flex-col gap-3 z-40">
        {/* ... Social Links content ... */}
        {[{ icon: <FiGithub size={24} />, url: "https://github.com/abhishek12221732" }, { icon: <FiLinkedin size={24} />, url: "https://www.linkedin.com/in/abhishekkumar1732/" }, { icon: <FiMail size={24} />, url: "#contact" },].map((item, index) => (
          <motion.a
            key={index}
            href={item.url}
            target={item.url.startsWith('http') ? '_blank' : '_self'}
            rel="noopener noreferrer"
            whileHover={{ y: -5, scale: 1.1 }}
            className="text-gray-400 hover:text-white transition-colors"
            // Add smooth scroll for #contact link if it's internal
            onClick={(e) => {
               if (item.url === '#contact') {
                 e.preventDefault();
                 smoothScrollTo('contact', 800);
               }
            }}
          >
            {item.icon}
          </motion.a>
        ))}
        <div className="h-16 w-px bg-gray-600 mx-auto mt-2"></div>
      </motion.div>
    </div>
  );
};

export default HomePage;