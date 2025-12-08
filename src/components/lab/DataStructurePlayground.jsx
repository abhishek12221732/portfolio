import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';

const DataStructurePlayground = ({ onClose }) => {
  const [activeStructure, setActiveStructure] = useState('stack');
  const [stack, setStack] = useState([5, 3, 8, 1]);
  const [queue, setQueue] = useState([2, 7, 4]);
  const [linkedList, setLinkedList] = useState([10, 20, 30, 40]);
  const [inputValue, setInputValue] = useState('');

  const structures = {
    stack: {
      name: 'Stack (LIFO)',
      description: 'Last In, First Out - like a stack of plates',
      data: stack,
      setData: setStack,
      operations: {
        push: (value) => setStack([...stack, value]),
        pop: () => setStack(stack.slice(0, -1)),
        clear: () => setStack([])
      }
    },
    queue: {
      name: 'Queue (FIFO)',
      description: 'First In, First Out - like a line at a store',
      data: queue,
      setData: setQueue,
      operations: {
        enqueue: (value) => setQueue([...queue, value]),
        dequeue: () => setQueue(queue.slice(1)),
        clear: () => setQueue([])
      }
    },
    linkedList: {
      name: 'Linked List',
      description: 'Nodes connected by pointers',
      data: linkedList,
      setData: setLinkedList,
      operations: {
        append: (value) => setLinkedList([...linkedList, value]),
        prepend: (value) => setLinkedList([value, ...linkedList]),
        remove: (index) => setLinkedList(linkedList.filter((_, i) => i !== index)),
        clear: () => setLinkedList([])
      }
    }
  };

  const currentStructure = structures[activeStructure];

  const handleAdd = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) return;

    if (activeStructure === 'stack') {
      currentStructure.operations.push(value);
    } else if (activeStructure === 'queue') {
      currentStructure.operations.enqueue(value);
    } else if (activeStructure === 'linkedList') {
      currentStructure.operations.append(value);
    }

    setInputValue('');
  };

  const handleRemove = () => {
    if (activeStructure === 'stack') {
      currentStructure.operations.pop();
    } else if (activeStructure === 'queue') {
      currentStructure.operations.dequeue();
    } else if (activeStructure === 'linkedList' && linkedList.length > 0) {
      currentStructure.operations.remove(linkedList.length - 1);
    }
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
            <h2 className="text-2xl font-bold text-white mb-1">Data Structure Playground</h2>
            <p className="text-gray-400 text-sm">Interactive visualization of common data structures</p>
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

        {/* Structure Selector */}
        <div className="flex gap-3 mb-6">
          {Object.entries(structures).map(([key, structure]) => (
            <button
              key={key}
              onClick={() => setActiveStructure(key)}
              className={`px-4 py-2 rounded-lg transition-all ${
                activeStructure === key
                  ? 'bg-cyan-600 text-white'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {structure.name}
            </button>
          ))}
        </div>

        {/* Description */}
        <div className="mb-6 p-4 glass rounded-xl">
          <p className="text-gray-300">{currentStructure.description}</p>
        </div>

        {/* Controls */}
        <div className="flex gap-3 mb-6">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="Enter a number..."
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-cyan-500 focus:outline-none"
          />
          <button
            onClick={handleAdd}
            className="btn-primary flex items-center gap-2"
          >
            <FiPlus size={18} />
            Add
          </button>
          <button
            onClick={handleRemove}
            disabled={currentStructure.data.length === 0}
            className="btn-secondary flex items-center gap-2 disabled:opacity-50"
          >
            <FiMinus size={18} />
            Remove
          </button>
          <button
            onClick={currentStructure.operations.clear}
            disabled={currentStructure.data.length === 0}
            className="btn-secondary flex items-center gap-2 disabled:opacity-50"
          >
            <FiTrash2 size={18} />
            Clear
          </button>
        </div>

        {/* Visualization */}
        <div className="bg-gray-900/50 rounded-xl p-8 border border-gray-800 min-h-[300px]">
          {activeStructure === 'stack' && (
            <div className="flex flex-col-reverse items-center gap-2">
              {stack.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0, y: -20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0, y: -20 }}
                  className="w-32 h-16 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg"
                >
                  {value}
                </motion.div>
              ))}
              {stack.length === 0 && (
                <p className="text-gray-500 text-center py-8">Stack is empty</p>
              )}
              <div className="mt-4 text-gray-400 text-sm">
                ↑ Top (Last In, First Out)
              </div>
            </div>
          )}

          {activeStructure === 'queue' && (
            <div className="flex flex-col items-center">
              <div className="flex gap-2 overflow-x-auto pb-4">
                {queue.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, x: -20 }}
                    animate={{ scale: 1, x: 0 }}
                    exit={{ scale: 0, x: 20 }}
                    className="min-w-[80px] h-20 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg"
                  >
                    {value}
                  </motion.div>
                ))}
                {queue.length === 0 && (
                  <p className="text-gray-500 text-center py-8">Queue is empty</p>
                )}
              </div>
              <div className="flex justify-between w-full mt-4 text-gray-400 text-sm">
                <span>← Front (Dequeue)</span>
                <span>Rear (Enqueue) →</span>
              </div>
            </div>
          )}

          {activeStructure === 'linkedList' && (
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-4 overflow-x-auto pb-4">
                {linkedList.map((value, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="relative"
                    >
                      <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex flex-col items-center justify-center text-white shadow-lg">
                        <span className="font-bold text-xl">{value}</span>
                        <button
                          onClick={() => currentStructure.operations.remove(index)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                    </motion.div>
                    {index < linkedList.length - 1 && (
                      <div className="text-gray-400 text-2xl">→</div>
                    )}
                  </div>
                ))}
                {linkedList.length === 0 && (
                  <p className="text-gray-500 text-center py-8">Linked list is empty</p>
                )}
              </div>
              <div className="mt-4 text-gray-400 text-sm">
                Head → Tail
              </div>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass rounded-lg p-4">
            <h4 className="text-white font-semibold mb-1">Size</h4>
            <p className="text-cyan-400 text-2xl font-bold">{currentStructure.data.length}</p>
          </div>
          <div className="glass rounded-lg p-4">
            <h4 className="text-white font-semibold mb-1">
              {activeStructure === 'stack' ? 'Top' : activeStructure === 'queue' ? 'Front' : 'Head'}
            </h4>
            <p className="text-cyan-400 text-2xl font-bold">
              {currentStructure.data.length > 0 ? currentStructure.data[0] : '-'}
            </p>
          </div>
          <div className="glass rounded-lg p-4">
            <h4 className="text-white font-semibold mb-1">
              {activeStructure === 'linkedList' ? 'Tail' : 'Last'}
            </h4>
            <p className="text-cyan-400 text-2xl font-bold">
              {currentStructure.data.length > 0 
                ? currentStructure.data[currentStructure.data.length - 1] 
                : '-'}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DataStructurePlayground;
