import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiCode, FiZap, FiCpu, FiLayers, FiActivity, FiBox, FiLock, FiUnlock, FiKey, FiShield, FiCheck } from 'react-icons/fi';
import SortingVisualizer from './lab/SortingVisualizer';
import PathfindingVisualizer from './lab/PathfindingVisualizer';
import GlassUIShowcase from './lab/GlassUIShowcase';
import StateMachineAnimator from './lab/StateMachineAnimator';
import MicroInteractionLibrary from './lab/MicroInteractionLibrary';
import APIRequestVisualizer from './lab/APIRequestVisualizer';

// End-to-End Encryption Demo Component
const EncryptedDemoContent = () => {
  const [message, setMessage] = useState('');
  const [encryptedMessage, setEncryptedMessage] = useState('');
  const [decryptedMessage, setDecryptedMessage] = useState('');
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [showProcess, setShowProcess] = useState(false);

  // Simple XOR encryption for demo
  const simpleEncrypt = (text) => {
    const key = 'SECRET_KEY_DEMO';
    let encrypted = '';
    for (let i = 0; i < text.length; i++) {
      encrypted += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return btoa(encrypted);
  };

  const simpleDecrypt = (encrypted) => {
    const key = 'SECRET_KEY_DEMO';
    try {
      const decoded = atob(encrypted);
      let decrypted = '';
      for (let i = 0; i < decoded.length; i++) {
        decrypted += String.fromCharCode(decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length));
      }
      return decrypted;
    } catch {
      return 'Invalid encrypted message';
    }
  };

  const handleEncrypt = async () => {
    if (!message.trim()) return;
    setIsEncrypting(true);
    setShowProcess(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const encrypted = simpleEncrypt(message);
    setEncryptedMessage(encrypted);
    setIsEncrypting(false);
  };

  const handleDecrypt = async () => {
    if (!encryptedMessage.trim()) return;
    setIsDecrypting(true);
    setShowProcess(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const decrypted = simpleDecrypt(encryptedMessage);
    setDecryptedMessage(decrypted);
    setIsDecrypting(false);
  };

  const encryptionSteps = [
    { icon: <FiKey />, label: 'Generate Keys', color: '#4a9eff' },
    { icon: <FiLock />, label: 'Encrypt Data', color: '#3d9991' },
    { icon: <FiShield />, label: 'Secure Transfer', color: '#d4af37' },
    { icon: <FiUnlock />, label: 'Decrypt Data', color: '#8b7fd8' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.6 }}
      viewport={{ once: true }}
      className="mt-16"
    >
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6">
          <FiShield className="text-[#4a9eff]" />
          <span className="text-sm text-[#b0b0b0]">Privacy & Security</span>
        </div>
        <h3 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
          End-to-End Encryption Demo
        </h3>
        <p className="text-[#808080] text-lg max-w-2xl mx-auto">
          See how encryption works. Try encrypting and decrypting your own messages.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Encryption Panel */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 glass rounded-lg">
              <FiLock className="text-[#4a9eff]" size={24} />
            </div>
            <h4 className="text-2xl font-bold text-[#e8e8e8]">Encrypt Message</h4>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-[#b0b0b0] mb-2">Your Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your secret message here..."
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#ffffff14] rounded-lg text-[#e8e8e8] placeholder-[#808080] focus:border-[#4a9eff] focus:outline-none transition-colors resize-none"
                rows={4}
              />
            </div>

            <button
              onClick={handleEncrypt}
              disabled={!message.trim() || isEncrypting}
              className={`w-full btn-primary ${(!message.trim() || isEncrypting) ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isEncrypting ? (
                <>
                  <FiZap className="animate-pulse" />
                  Encrypting...
                </>
              ) : (
                <>
                  <FiLock />
                  Encrypt Message
                </>
              )}
            </button>

            {encryptedMessage && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 glass rounded-lg"
              >
                <div className="flex items-center gap-2 mb-2">
                  <FiCheck className="text-green-400" />
                  <span className="text-sm text-[#b0b0b0]">Encrypted Output</span>
                </div>
                <code className="text-xs text-[#4a9eff] break-all font-mono">
                  {encryptedMessage}
                </code>
              </motion.div>
            )}
          </div>
        </div>

        {/* Decryption Panel */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 glass rounded-lg">
              <FiUnlock className="text-[#3d9991]" size={24} />
            </div>
            <h4 className="text-2xl font-bold text-[#e8e8e8]">Decrypt Message</h4>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-[#b0b0b0] mb-2">Encrypted Message</label>
              <textarea
                value={encryptedMessage}
                onChange={(e) => setEncryptedMessage(e.target.value)}
                placeholder="Paste encrypted message here..."
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#ffffff14] rounded-lg text-[#e8e8e8] placeholder-[#808080] focus:border-[#3d9991] focus:outline-none transition-colors resize-none font-mono text-xs"
                rows={4}
              />
            </div>

            <button
              onClick={handleDecrypt}
              disabled={!encryptedMessage.trim() || isDecrypting}
              className={`w-full btn-secondary ${(!encryptedMessage.trim() || isDecrypting) ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isDecrypting ? (
                <>
                  <FiZap className="animate-pulse" />
                  Decrypting...
                </>
              ) : (
                <>
                  <FiUnlock />
                  Decrypt Message
                </>
              )}
            </button>

            {decryptedMessage && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 glass rounded-lg"
              >
                <div className="flex items-center gap-2 mb-2">
                  <FiCheck className="text-green-400" />
                  <span className="text-sm text-[#b0b0b0]">Decrypted Output</span>
                </div>
                <p className="text-[#e8e8e8]">{decryptedMessage}</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Encryption Process Visualization */}
      {showProcess && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h4 className="text-xl font-bold text-[#e8e8e8] mb-6 text-center">
            How It Works
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {encryptionSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
                className="card text-center"
              >
                <div 
                  className="w-16 h-16 mx-auto mb-3 glass rounded-full flex items-center justify-center"
                  style={{ boxShadow: `0 0 20px ${step.color}40` }}
                >
                  <div style={{ color: step.color }} className="text-2xl">
                    {step.icon}
                  </div>
                </div>
                <p className="text-sm text-[#b0b0b0]">{step.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Educational Content */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <FiShield className="text-[#4a9eff] mb-3" size={32} />
          <h5 className="text-lg font-bold text-[#e8e8e8] mb-2">End-to-End</h5>
          <p className="text-sm text-[#b0b0b0]">
            Messages are encrypted on your device and only decrypted by the recipient.
          </p>
        </div>

        <div className="card">
          <FiKey className="text-[#3d9991] mb-3" size={32} />
          <h5 className="text-lg font-bold text-[#e8e8e8] mb-2">Private Keys</h5>
          <p className="text-sm text-[#b0b0b0]">
            Your private key never leaves your device. It's the only way to decrypt messages.
          </p>
        </div>

        <div className="card">
          <FiLock className="text-[#d4af37] mb-3" size={32} />
          <h5 className="text-lg font-bold text-[#e8e8e8] mb-2">Zero Knowledge</h5>
          <p className="text-sm text-[#b0b0b0]">
            Even the server can't read your messages. Privacy by design, not by policy.
          </p>
        </div>
      </div>

      {/* Note */}
      <div className="text-center">
        <div className="glass-strong rounded-2xl p-6 max-w-3xl mx-auto border border-[#ffffff14]">
          <p className="text-sm text-[#808080]">
            <strong className="text-[#e8e8e8]">Note:</strong> This is a simplified demo using XOR encryption. 
            Production systems use AES-256, RSA, or similar industry-standard algorithms.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const Lab = () => {
  const [activeDemo, setActiveDemo] = useState(null);

  const experiments = [
    {
      id: 'sorting-viz',
      title: 'Sorting Algorithm Visualizer',
      description: 'Watch bubble sort, quick sort, and merge sort in action',
      icon: <FiActivity className="text-[#4a9eff]" size={32} />,
      category: 'Algorithm',
      status: 'Interactive',
      color: '#4a9eff'
    },
    {
      id: 'glass-components',
      title: 'Glass Morphism UI Kit',
      description: 'Reusable React components with glass effects',
      icon: <FiBox className="text-[#3d9991]" size={32} />,
      category: 'UI/UX',
      status: 'Demo',
      color: '#3d9991'
    },
    {
      id: 'pathfinding',
      title: 'A* Pathfinding Visualizer',
      description: 'See how A* algorithm finds the shortest path',
      icon: <FiLayers className="text-[#d4af37]" size={32} />,
      category: 'Algorithm',
      status: 'Interactive',
      color: '#d4af37'
    },
    {
      id: 'state-machine',
      title: 'State Machine Animator',
      description: 'Visualize state transitions in real-time',
      icon: <FiCpu className="text-[#8b7fd8]" size={32} />,
      category: 'System Design',
      status: 'Demo',
      color: '#8b7fd8'
    },
    {
      id: 'micro-animations',
      title: 'Micro-interaction Library',
      description: 'Collection of smooth, purposeful animations',
      icon: <FiZap className="text-[#4a9eff]" size={32} />,
      category: 'UI/UX',
      status: 'Demo',
      color: '#4a9eff'
    },
    {
      id: 'api-visualizer',
      title: 'API Request Visualizer',
      description: 'Visualize HTTP requests and responses in real-time',
      icon: <FiCode className="text-[#3d9991]" size={32} />,
      category: 'System Design',
      status: 'Interactive',
      color: '#3d9991'
    }
  ];

  const categories = ['All', 'Algorithm', 'UI/UX', 'System Design'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredExperiments = selectedCategory === 'All' 
    ? experiments 
    : experiments.filter(exp => exp.category === selectedCategory);

  return (
    <section id="lab" className="relative py-32 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#121212] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-grid opacity-20"></div>
      <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-[#4a9eff]/5 to-[#3d9991]/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6">
            <FiZap className="text-[#d4af37]" />
            <span className="text-sm text-[#b0b0b0]">Experimental Playground</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            The Lab
          </h2>
          <p className="text-[#808080] text-lg max-w-2xl mx-auto mb-8">
            Micro-experiments, algorithm visualizers, and UI components. 
            I build because I like building.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  selectedCategory === category
                    ? 'glass-strong text-[#4a9eff] border border-[#4a9eff]/30'
                    : 'glass text-[#808080] hover:text-[#b0b0b0]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Experiments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExperiments.map((experiment, index) => (
            <motion.div
              key={experiment.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="card group cursor-pointer relative overflow-hidden pb-6"
              onClick={() => setActiveDemo(experiment.id)}
            >
              {/* Status Badge */}
              <div className="absolute top-4 right-4 px-3 py-1 glass rounded-full text-xs">
                <span className="text-[#b0b0b0]">{experiment.status}</span>
              </div>

              {/* Icon */}
              <div className="mb-4 p-4 glass rounded-xl inline-block group-hover:shadow-glow-blue transition-all duration-300">
                {experiment.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-[#e8e8e8] mb-2 group-hover:text-[#4a9eff] transition-colors">
                {experiment.title}
              </h3>
              
              <p className="text-[#b0b0b0] mb-4 text-sm leading-relaxed">
                {experiment.description}
              </p>

              {/* Category Tag */}
              <div className="flex items-center gap-2 mb-3">
                <div 
                  className="w-2 h-2 rounded-full" 
                  style={{ backgroundColor: experiment.color }}
                ></div>
                <span className="text-xs text-[#808080]">{experiment.category}</span>
              </div>

              {/* Hover Effect */}
              <div 
                className="absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b"
                style={{ backgroundColor: experiment.color }}
              ></div>
            </motion.div>
          ))}
        </div>

        {/* End-to-End Encryption Demo */}
        <EncryptedDemoContent />
      </div>

      {/* Demo Modals */}
      {activeDemo === 'sorting-viz' && (
        <SortingVisualizer onClose={() => setActiveDemo(null)} />
      )}
      
      {activeDemo === 'pathfinding' && (
        <PathfindingVisualizer onClose={() => setActiveDemo(null)} />
      )}
      
      {activeDemo === 'glass-components' && (
        <GlassUIShowcase onClose={() => setActiveDemo(null)} />
      )}
      
      {activeDemo === 'state-machine' && (
        <StateMachineAnimator onClose={() => setActiveDemo(null)} />
      )}
      
      {activeDemo === 'micro-animations' && (
        <MicroInteractionLibrary onClose={() => setActiveDemo(null)} />
      )}
      
      {activeDemo === 'api-visualizer' && (
        <APIRequestVisualizer onClose={() => setActiveDemo(null)} />
      )}
    </section>
  );
};

export default Lab;
