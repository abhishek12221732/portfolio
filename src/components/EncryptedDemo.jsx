import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiLock, FiUnlock, FiKey, FiShield, FiZap, FiCheck } from 'react-icons/fi';

const EncryptedDemo = () => {
  const [message, setMessage] = useState('');
  const [encryptedMessage, setEncryptedMessage] = useState('');
  const [decryptedMessage, setDecryptedMessage] = useState('');
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [showProcess, setShowProcess] = useState(false);

  // Simple XOR encryption for demo (in production, use proper crypto libraries)
  const simpleEncrypt = (text) => {
    const key = 'SECRET_KEY_DEMO';
    let encrypted = '';
    for (let i = 0; i < text.length; i++) {
      encrypted += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return btoa(encrypted); // Base64 encode
  };

  const simpleDecrypt = (encrypted) => {
    const key = 'SECRET_KEY_DEMO';
    try {
      const decoded = atob(encrypted); // Base64 decode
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
    
    // Simulate encryption process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const encrypted = simpleEncrypt(message);
    setEncryptedMessage(encrypted);
    setIsEncrypting(false);
  };

  const handleDecrypt = async () => {
    if (!encryptedMessage.trim()) return;
    
    setIsDecrypting(true);
    setShowProcess(true);
    
    // Simulate decryption process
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
    <section id="encrypted-demo" className="relative py-32 px-6 bg-gradient-to-b from-[#121212] to-[#0a0a0a] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-grid opacity-20"></div>
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-[#4a9eff]/5 to-[#3d9991]/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6">
            <FiShield className="text-[#4a9eff]" />
            <span className="text-sm text-[#b0b0b0]">Privacy & Security</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            End-to-End Encryption Demo
          </h2>
          <p className="text-[#808080] text-lg max-w-2xl mx-auto">
            See how encryption works. Try encrypting and decrypting your own messages. 
            Privacy isn't optional—it's fundamental.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Encryption Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 glass rounded-lg">
                <FiLock className="text-[#4a9eff]" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-[#e8e8e8]">Encrypt Message</h3>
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
          </motion.div>

          {/* Decryption Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 glass rounded-lg">
                <FiUnlock className="text-[#3d9991]" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-[#e8e8e8]">Decrypt Message</h3>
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
          </motion.div>
        </div>

        {/* Encryption Process Visualization */}
        {showProcess && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h3 className="text-xl font-bold text-[#e8e8e8] mb-6 text-center">
              How It Works
            </h3>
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
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          <div className="card">
            <FiShield className="text-[#4a9eff] mb-3" size={32} />
            <h4 className="text-lg font-bold text-[#e8e8e8] mb-2">End-to-End</h4>
            <p className="text-sm text-[#b0b0b0]">
              Messages are encrypted on your device and only decrypted by the recipient. 
              No one in between can read them.
            </p>
          </div>

          <div className="card">
            <FiKey className="text-[#3d9991] mb-3" size={32} />
            <h4 className="text-lg font-bold text-[#e8e8e8] mb-2">Private Keys</h4>
            <p className="text-sm text-[#b0b0b0]">
              Your private key never leaves your device. It's the only way to decrypt 
              messages meant for you.
            </p>
          </div>

          <div className="card">
            <FiLock className="text-[#d4af37] mb-3" size={32} />
            <h4 className="text-lg font-bold text-[#e8e8e8] mb-2">Zero Knowledge</h4>
            <p className="text-sm text-[#b0b0b0]">
              Even the server can't read your messages. Privacy by design, 
              not by policy.
            </p>
          </div>
        </motion.div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="glass-strong rounded-2xl p-6 max-w-3xl mx-auto border border-[#ffffff14]">
            <p className="text-sm text-[#808080]">
              <strong className="text-[#e8e8e8]">Note:</strong> This is a simplified demo using XOR encryption. 
              Production systems use AES-256, RSA, or similar industry-standard algorithms. 
              The principle remains the same: your data, your keys, your privacy.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EncryptedDemo;
