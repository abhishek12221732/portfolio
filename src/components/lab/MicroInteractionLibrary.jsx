import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiBell, FiStar, FiThumbsUp, FiCheck, FiX } from 'react-icons/fi';

const MicroInteractionLibrary = ({ onClose }) => {
  const [likeCount, setLikeCount] = useState(42);
  const [isLiked, setIsLiked] = useState(false);
  const [isNotified, setIsNotified] = useState(false);
  const [rating, setRating] = useState(0);
  const [isChecked, setIsChecked] = useState(false);

  const interactions = [
    {
      id: 'like-button',
      name: 'Like Button',
      description: 'Animated heart with counter',
      component: (
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setIsLiked(!isLiked);
            setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
          }}
          className="flex items-center gap-2 px-6 py-3 glass rounded-full hover:bg-white/10 transition-colors"
        >
          <motion.div
            animate={{
              scale: isLiked ? [1, 1.3, 1] : 1,
              rotate: isLiked ? [0, -10, 10, 0] : 0
            }}
            transition={{ duration: 0.3 }}
          >
            <FiHeart
              size={24}
              className={isLiked ? 'fill-red-500 text-red-500' : 'text-gray-400'}
            />
          </motion.div>
          <span className="text-white font-medium">{likeCount}</span>
        </motion.button>
      )
    },
    {
      id: 'notification-bell',
      name: 'Notification Bell',
      description: 'Animated bell with badge',
      component: (
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsNotified(!isNotified)}
          className="relative px-6 py-3 glass rounded-full hover:bg-white/10 transition-colors"
        >
          <motion.div
            animate={{
              rotate: isNotified ? [0, -20, 20, -20, 20, 0] : 0
            }}
            transition={{ duration: 0.5 }}
          >
            <FiBell size={24} className={isNotified ? 'text-cyan-400' : 'text-gray-400'} />
          </motion.div>
          {isNotified && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
            >
              <span className="text-white text-xs font-bold">3</span>
            </motion.div>
          )}
        </motion.button>
      )
    },
    {
      id: 'star-rating',
      name: 'Star Rating',
      description: 'Interactive 5-star rating',
      component: (
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <motion.button
              key={star}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setRating(star)}
              className="p-2"
            >
              <motion.div
                animate={{
                  scale: rating >= star ? [1, 1.2, 1] : 1,
                  rotate: rating >= star ? [0, -10, 10, 0] : 0
                }}
                transition={{ duration: 0.3 }}
              >
                <FiStar
                  size={28}
                  className={rating >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}
                />
              </motion.div>
            </motion.button>
          ))}
        </div>
      )
    },
    {
      id: 'toggle-switch',
      name: 'Toggle Switch',
      description: 'Smooth animated toggle',
      component: (
        <button
          onClick={() => setIsChecked(!isChecked)}
          className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${
            isChecked ? 'bg-cyan-500' : 'bg-gray-600'
          }`}
        >
          <motion.div
            animate={{
              x: isChecked ? 32 : 0
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-lg"
          />
        </button>
      )
    },
    {
      id: 'success-button',
      name: 'Success Button',
      description: 'Button with success state',
      component: <SuccessButton />
    },
    {
      id: 'loading-dots',
      name: 'Loading Dots',
      description: 'Animated loading indicator',
      component: <LoadingDots />
    }
  ];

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
        className="glass-strong rounded-2xl p-6 max-w-5xl w-full border border-white/10 max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Micro-interaction Library</h2>
            <p className="text-gray-400 text-sm">Collection of smooth, purposeful animations</p>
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

        {/* Interactions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {interactions.map((interaction) => (
            <div key={interaction.id} className="glass rounded-xl p-6 border border-white/5">
              <h3 className="text-white font-semibold mb-1">{interaction.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{interaction.description}</p>
              <div className="flex items-center justify-center min-h-[80px] bg-gray-900/50 rounded-lg p-4">
                {interaction.component}
              </div>
            </div>
          ))}
        </div>

        {/* Info */}
        <div className="mt-6 p-4 glass rounded-xl">
          <p className="text-gray-400 text-sm text-center">
            <span className="text-cyan-400 font-semibold">Tip:</span> Click and interact with each component to see the animations!
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Success Button Component
const SuccessButton = () => {
  const [status, setStatus] = useState('idle'); // idle, loading, success

  const handleClick = async () => {
    setStatus('loading');
    await new Promise(resolve => setTimeout(resolve, 2000));
    setStatus('success');
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus('idle');
  };

  return (
    <motion.button
      onClick={handleClick}
      disabled={status !== 'idle'}
      className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
        status === 'success'
          ? 'bg-green-500 text-white'
          : status === 'loading'
          ? 'bg-blue-500 text-white'
          : 'bg-cyan-600 text-white hover:bg-cyan-700'
      }`}
      whileTap={{ scale: status === 'idle' ? 0.95 : 1 }}
    >
      <div className="flex items-center gap-2">
        {status === 'loading' && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
          />
        )}
        {status === 'success' && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          >
            <FiCheck size={20} />
          </motion.div>
        )}
        <span>
          {status === 'idle' && 'Submit'}
          {status === 'loading' && 'Processing...'}
          {status === 'success' && 'Success!'}
        </span>
      </div>
    </motion.button>
  );
};

// Loading Dots Component
const LoadingDots = () => {
  return (
    <div className="flex gap-2">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-3 h-3 bg-cyan-400 rounded-full"
          animate={{
            y: [0, -10, 0],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.2
          }}
        />
      ))}
    </div>
  );
};

export default MicroInteractionLibrary;
