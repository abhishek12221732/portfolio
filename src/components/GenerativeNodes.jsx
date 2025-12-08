// src/components/GenerativeNodes.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// --- Configuration ---
const NUM_NODES = 20; // How many nodes to render
const MIN_SIZE = 6;    // Minimum size of a node (px)
const MAX_SIZE = 14;   // Maximum size of a node (px)
const MIN_DURATION = 8; // Minimum animation duration (seconds)
const MAX_DURATION = 15; // Maximum animation duration (seconds)
const MAX_TRAVEL = 50; // Max distance a node will drift from its start (px)
// Use colors from your theme gradient
const NODE_COLORS = ['#a78bfa', '#c084fc', '#f472b6', '#fb7185', '#fda4af'];
// --- End Configuration ---

const getRandom = (min, max) => Math.random() * (max - min) + min;

const GenerativeNodes = () => {
  const [nodes, setNodes] = useState([]);
  const [containerSize, setContainerSize] = useState({ width: 300, height: 300 }); // Default size

  // Ref for the container to get its dimensions
  const containerRef = React.useRef(null);

  // Initialize nodes based on container size
  useEffect(() => {
    const updateNodes = () => {
      if (containerRef.current) {
        const { offsetWidth: width, offsetHeight: height } = containerRef.current;
        setContainerSize({ width, height });

        const generatedNodes = Array.from({ length: NUM_NODES }).map((_, i) => {
          const size = getRandom(MIN_SIZE, MAX_SIZE);
          // Ensure nodes start within bounds, accounting for their size
          const x = getRandom(0, width - size);
          const y = getRandom(0, height - size);
          const color = NODE_COLORS[Math.floor(Math.random() * NODE_COLORS.length)];
          const duration = getRandom(MIN_DURATION, MAX_DURATION);

          // Calculate random drift targets within MAX_TRAVEL distance
          const targetX = [
              x + getRandom(-MAX_TRAVEL, MAX_TRAVEL),
              x + getRandom(-MAX_TRAVEL, MAX_TRAVEL),
              x // Return near original x
          ].map(val => Math.max(0, Math.min(width - size, val))); // Clamp within bounds

          const targetY = [
              y + getRandom(-MAX_TRAVEL, MAX_TRAVEL),
              y + getRandom(-MAX_TRAVEL, MAX_TRAVEL),
              y // Return near original y
          ].map(val => Math.max(0, Math.min(height - size, val))); // Clamp within bounds


          return {
            id: i,
            x,
            y,
            targetX,
            targetY,
            size,
            color,
            duration,
            delay: getRandom(0, 2), // Stagger start times slightly
            scalePulse: [1, getRandom(1.1, 1.5), 1], // Pulse effect
          };
        });
        setNodes(generatedNodes);
      }
    };

    // Initial generation
    updateNodes();

    // Optional: Update on resize - Debounce this in a real app for performance
    const handleResize = () => updateNodes();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);

  }, []); // Empty dependency array ensures this runs once on mount + handles resize cleanup

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full aspect-square max-w-sm sm:max-w-md md:max-w-none bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden shadow-xl"
      style={{ minHeight: '250px' }} // Ensure minimum height
    >
       {/* Optional: Subtle background grid */}
       <div className="absolute inset-0 z-0 opacity-10">
         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
           <defs>
             <pattern id="smallGrid" width="15" height="15" patternUnits="userSpaceOnUse">
               <path d="M 15 0 L 0 0 0 15" fill="none" stroke="gray" strokeWidth="0.5"/>
             </pattern>
           </defs>
           <rect width="100%" height="100%" fill="url(#smallGrid)" />
         </svg>
       </div>

      {/* Render the nodes */}
      {nodes.map(node => (
        <motion.div
          key={node.id}
          className="absolute rounded-full"
          style={{
            width: node.size,
            height: node.size,
            backgroundColor: node.color,
            x: node.x, // Set initial position directly
            y: node.y,
            boxShadow: `0 0 ${node.size * 1.5}px ${node.color}55`, // Subtle glow
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.8, 0.8, 0.8, 0], // Fade in and out
            scale: node.scalePulse, // Pulsing scale
            x: node.targetX,        // Animate x drift
            y: node.targetY,        // Animate y drift
          }}
          transition={{
            duration: node.duration,
            delay: node.delay,
            repeat: Infinity,
            repeatType: 'loop', // Loop smoothly
            ease: "easeInOut",
            opacity: { times: [0, 0.1, 0.9, 0.95, 1], duration: node.duration }, // Control fade timing
            scale: { times: [0, 0.5, 1], duration: node.duration / 2, repeat: Infinity, repeatType: 'mirror' } // Scale pulse timing
          }}
        />
      ))}
    </div>
  );
};

export default GenerativeNodes;