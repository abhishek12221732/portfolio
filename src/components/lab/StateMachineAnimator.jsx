import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay, FiRotateCw } from 'react-icons/fi';

const StateMachineAnimator = ({ onClose }) => {
  const [currentState, setCurrentState] = useState('idle');
  const [history, setHistory] = useState(['idle']);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Define state machine for a simple traffic light
  const states = {
    idle: {
      name: 'Idle',
      color: '#6b7280',
      transitions: ['loading'],
      description: 'System is idle and waiting'
    },
    loading: {
      name: 'Loading',
      color: '#3b82f6',
      transitions: ['success', 'error'],
      description: 'Processing request...'
    },
    success: {
      name: 'Success',
      color: '#10b981',
      transitions: ['idle'],
      description: 'Operation completed successfully'
    },
    error: {
      name: 'Error',
      color: '#ef4444',
      transitions: ['idle', 'loading'],
      description: 'An error occurred'
    }
  };

  const transition = async (nextState, fromState = null) => {
    const stateToCheck = fromState || currentState;
    
    if (!states[stateToCheck].transitions.includes(nextState)) {
      console.warn(`Invalid transition from ${stateToCheck} to ${nextState}`);
      return false;
    }

    setIsAnimating(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setCurrentState(nextState);
    setHistory(prev => [...prev, nextState]);
    setIsAnimating(false);
    return true;
  };

  const reset = () => {
    setCurrentState('idle');
    setHistory(['idle']);
    setIsPlaying(false);
  };

  const autoPlay = async () => {
    if (isPlaying) return;
    
    setIsPlaying(true);
    
    // Reset to idle first
    setCurrentState('idle');
    setHistory(['idle']);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Valid sequence with explicit state tracking
    setCurrentState('loading');
    setHistory(prev => [...prev, 'loading']);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setCurrentState('success');
    setHistory(prev => [...prev, 'success']);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setCurrentState('idle');
    setHistory(prev => [...prev, 'idle']);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setCurrentState('loading');
    setHistory(prev => [...prev, 'loading']);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setCurrentState('error');
    setHistory(prev => [...prev, 'error']);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setCurrentState('idle');
    setHistory(prev => [...prev, 'idle']);
    
    setIsPlaying(false);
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
        className="glass-strong rounded-2xl p-6 max-w-5xl w-full border border-white/10 max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">State Machine Animator</h2>
            <p className="text-gray-400 text-sm">Visualize state transitions in real-time</p>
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
        <div className="flex gap-3 mb-8">
          <button
            onClick={autoPlay}
            disabled={isAnimating || isPlaying}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:from-gray-700 disabled:to-gray-700 text-white px-4 py-1.5 rounded-lg flex items-center gap-2 transition-all shadow-lg hover:shadow-cyan-500/50 disabled:shadow-none disabled:opacity-50 text-sm font-medium"
          >
            <FiPlay size={14} />
            {isPlaying ? 'Playing...' : 'Auto Play'}
          </button>
          <button
            onClick={reset}
            disabled={isAnimating || isPlaying}
            className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all disabled:opacity-50 text-sm"
          >
            <FiRotateCw size={14} />
            Reset
          </button>
        </div>

        {/* State Diagram */}
        <div className="bg-gray-900/50 rounded-xl p-8 border border-gray-800 mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(states).map(([key, state]) => (
              <motion.div
                key={key}
                animate={{
                  scale: currentState === key ? 1.1 : 1,
                  borderColor: currentState === key ? state.color : '#374151'
                }}
                className="relative"
              >
                {/* State Node */}
                <div
                  className="rounded-xl p-6 border-2 transition-all duration-300"
                  style={{
                    backgroundColor: currentState === key ? `${state.color}20` : '#1f2937',
                    borderColor: currentState === key ? state.color : '#374151'
                  }}
                >
                  <div className="text-center">
                    <div
                      className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center"
                      style={{ backgroundColor: state.color }}
                    >
                      <span className="text-white font-bold text-xl">
                        {state.name.charAt(0)}
                      </span>
                    </div>
                    <h3 className="text-white font-semibold mb-1">{state.name}</h3>
                    <p className="text-gray-400 text-xs">{state.description}</p>
                  </div>
                </div>

                {/* Transition Buttons */}
                <div className="mt-3 space-y-1">
                  {state.transitions.map(nextState => (
                    <button
                      key={nextState}
                      onClick={() => transition(nextState)}
                      disabled={currentState !== key || isAnimating || isPlaying}
                      className="w-full text-xs px-2 py-1 glass rounded text-gray-300 hover:text-white disabled:opacity-30 transition-colors"
                    >
                      → {states[nextState].name}
                    </button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Current State Indicator */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 glass rounded-full">
              <div
                className="w-3 h-3 rounded-full animate-pulse"
                style={{ backgroundColor: states[currentState].color }}
              ></div>
              <span className="text-white font-medium">
                Current State: <span style={{ color: states[currentState].color }}>{states[currentState].name}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Transition History */}
        <div className="glass rounded-xl p-4">
          <h3 className="text-white font-semibold mb-3">Transition History</h3>
          <div className="flex flex-wrap gap-2">
            {history.map((state, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2"
              >
                <div
                  className="px-3 py-1 rounded-full text-sm text-white"
                  style={{ backgroundColor: states[state].color }}
                >
                  {states[state].name}
                </div>
                {idx < history.length - 1 && (
                  <span className="text-gray-600">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default StateMachineAnimator;
