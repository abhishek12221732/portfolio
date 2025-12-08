import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCopy, FiCheck } from 'react-icons/fi';

const GlassUIShowcase = ({ onClose }) => {
  const [copied, setCopied] = useState(null);
  const [blurIntensity, setBlurIntensity] = useState(12);
  const [opacity, setOpacity] = useState(0.05);

  const components = [
    {
      id: 'card',
      name: 'Glass Card',
      code: `<div className="glass rounded-xl p-6">
  <h3 className="text-white font-bold mb-2">Glass Card</h3>
  <p className="text-gray-400">Beautiful glassmorphism effect</p>
</div>`,
    },
    {
      id: 'button',
      name: 'Glass Button',
      code: `<button className="glass px-6 py-3 rounded-lg text-white hover:bg-white/10 transition-colors">
  Click Me
</button>`,
    },
    {
      id: 'input',
      name: 'Glass Input',
      code: `<input 
  type="text" 
  placeholder="Enter text..." 
  className="glass px-4 py-2 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
/>`,
    },
    {
      id: 'badge',
      name: 'Glass Badge',
      code: `<span className="glass px-3 py-1 rounded-full text-sm text-gray-300">
  Badge
</span>`,
    },
  ];

  const copyToClipboard = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#0a0a0a]/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass-strong rounded-2xl p-6 max-w-6xl w-full border border-white/10 max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Glass Morphism UI Kit</h2>
            <p className="text-gray-400 text-sm">Reusable components with glassmorphism effects</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 p-4 glass rounded-xl">
          <div>
            <label className="text-sm text-gray-400 mb-2 block">
              Blur Intensity: {blurIntensity}px
            </label>
            <input
              type="range"
              min="4"
              max="24"
              value={blurIntensity}
              onChange={(e) => setBlurIntensity(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-2 block">
              Background Opacity: {(opacity * 100).toFixed(0)}%
            </label>
            <input
              type="range"
              min="0.01"
              max="0.2"
              step="0.01"
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        {/* Components Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {components.map((component) => (
            <div key={component.id} className="space-y-4">
              {/* Component Name */}
              <h3 className="text-lg font-semibold text-white">{component.name}</h3>

              {/* Live Preview */}
              <div 
                className="bg-gradient-to-br from-purple-600/20 to-cyan-600/20 rounded-xl p-8 flex items-center justify-center min-h-[120px]"
              >
                <div
                  style={{
                    backdropFilter: `blur(${blurIntensity}px)`,
                    WebkitBackdropFilter: `blur(${blurIntensity}px)`,
                    backgroundColor: `rgba(255, 255, 255, ${opacity})`,
                  }}
                  className="border border-white/10 rounded-xl p-6"
                >
                  {component.id === 'card' && (
                    <div>
                      <h4 className="text-white font-bold mb-2">Glass Card</h4>
                      <p className="text-gray-400 text-sm">Beautiful glassmorphism effect</p>
                    </div>
                  )}
                  {component.id === 'button' && (
                    <button className="px-6 py-3 text-white hover:bg-white/10 transition-colors rounded-lg">
                      Click Me
                    </button>
                  )}
                  {component.id === 'input' && (
                    <input
                      type="text"
                      placeholder="Enter text..."
                      className="px-4 py-2 bg-transparent text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded-lg"
                    />
                  )}
                  {component.id === 'badge' && (
                    <span className="px-3 py-1 text-sm text-gray-300 rounded-full">
                      Badge
                    </span>
                  )}
                </div>
              </div>

              {/* Code Block */}
              <div className="relative">
                <pre className="bg-gray-900 rounded-lg p-4 text-sm overflow-x-auto border border-gray-800">
                  <code className="text-gray-300 font-mono">{component.code}</code>
                </pre>
                <button
                  onClick={() => copyToClipboard(component.code, component.id)}
                  className="absolute top-2 right-2 p-2 glass rounded-lg hover:bg-white/10 transition-colors"
                  title="Copy code"
                >
                  {copied === component.id ? (
                    <FiCheck className="text-green-400" size={16} />
                  ) : (
                    <FiCopy className="text-gray-400" size={16} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CSS Class Info */}
        <div className="mt-8 p-4 glass rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-3">CSS Class Reference</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-3">
              <code className="text-cyan-400 font-mono">.glass</code>
              <span className="text-gray-400">
                Basic glassmorphism with backdrop blur and semi-transparent background
              </span>
            </div>
            <div className="flex items-start gap-3">
              <code className="text-cyan-400 font-mono">.glass-strong</code>
              <span className="text-gray-400">
                Stronger glass effect with more opacity and blur
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default GlassUIShowcase;
