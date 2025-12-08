import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiPause, FiRotateCw, FiShuffle } from 'react-icons/fi';

const SortingVisualizer = ({ onClose }) => {
  const [array, setArray] = useState([]);
  const [sorting, setSorting] = useState(false);
  const [algorithm, setAlgorithm] = useState('bubble');
  const [speed, setSpeed] = useState(50);
  const [comparing, setComparing] = useState([]);
  const [sorted, setSorted] = useState([]);
  const isCancelledRef = useRef(false);

  // Generate random array
  const generateArray = () => {
    const newArray = [];
    for (let i = 0; i < 50; i++) {
      newArray.push(Math.floor(Math.random() * 400) + 10);
    }
    setArray(newArray);
    setComparing([]);
    setSorted([]);
  };

  useEffect(() => {
    generateArray();
  }, []);

  // Sleep function for animation
  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  // Bubble Sort
  const bubbleSort = async () => {
    const arr = [...array];
    const n = arr.length;
    
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (isCancelledRef.current) return;
        
        setComparing([j, j + 1]);
        await sleep(101 - speed);
        
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
        }
      }
      setSorted(prev => [...prev, n - i - 1]);
    }
    setSorted(prev => [...prev, 0]);
    setComparing([]);
  };

  // Quick Sort
  const quickSort = async () => {
    const arr = [...array];
    
    const partition = async (low, high) => {
      const pivot = arr[high];
      let i = low - 1;
      
      for (let j = low; j < high; j++) {
        if (isCancelledRef.current) return i + 1;
        
        setComparing([j, high]);
        await sleep(101 - speed);
        
        if (arr[j] < pivot) {
          i++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          setArray([...arr]);
        }
      }
      
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      setArray([...arr]);
      return i + 1;
    };
    
    const quickSortHelper = async (low, high) => {
      if (low < high) {
        const pi = await partition(low, high);
        setSorted(prev => [...prev, pi]);
        await quickSortHelper(low, pi - 1);
        await quickSortHelper(pi + 1, high);
      } else if (low === high) {
        setSorted(prev => [...prev, low]);
      }
    };
    
    await quickSortHelper(0, arr.length - 1);
    setComparing([]);
  };

  // Merge Sort
  const mergeSort = async () => {
    const arr = [...array];
    
    const merge = async (left, mid, right) => {
      const leftArr = arr.slice(left, mid + 1);
      const rightArr = arr.slice(mid + 1, right + 1);
      
      let i = 0, j = 0, k = left;
      
      while (i < leftArr.length && j < rightArr.length) {
        if (isCancelledRef.current) return;
        
        setComparing([left + i, mid + 1 + j]);
        await sleep(101 - speed);
        
        if (leftArr[i] <= rightArr[j]) {
          arr[k] = leftArr[i];
          i++;
        } else {
          arr[k] = rightArr[j];
          j++;
        }
        setArray([...arr]);
        k++;
      }
      
      while (i < leftArr.length) {
        arr[k] = leftArr[i];
        setArray([...arr]);
        i++;
        k++;
      }
      
      while (j < rightArr.length) {
        arr[k] = rightArr[j];
        setArray([...arr]);
        j++;
        k++;
      }
    };
    
    const mergeSortHelper = async (left, right) => {
      if (left < right) {
        const mid = Math.floor((left + right) / 2);
        await mergeSortHelper(left, mid);
        await mergeSortHelper(mid + 1, right);
        await merge(left, mid, right);
        
        if (left === 0 && right === arr.length - 1) {
          setSorted(Array.from({ length: arr.length }, (_, i) => i));
        }
      }
    };
    
    await mergeSortHelper(0, arr.length - 1);
    setComparing([]);
  };

  const startSorting = async () => {
    setSorting(true);
    isCancelledRef.current = false;
    setSorted([]);
    setComparing([]);
    
    if (algorithm === 'bubble') {
      await bubbleSort();
    } else if (algorithm === 'quick') {
      await quickSort();
    } else if (algorithm === 'merge') {
      await mergeSort();
    }
    
    setSorting(false);
  };

  const stopSorting = () => {
    isCancelledRef.current = true;
    setSorting(false);
  };

  const resetArray = () => {
    isCancelledRef.current = true;
    setSorting(false);
    generateArray();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#0a0a0a]/95 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass-strong rounded-2xl p-4 sm:p-6 max-w-4xl w-full border border-white/10 max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-start gap-2 mb-4 sm:mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">Sorting Algorithm Visualizer</h2>
            <p className="text-gray-400 text-xs sm:text-sm hidden sm:block">Watch sorting algorithms in action</p>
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
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          {/* Algorithm Selection */}
          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value)}
            disabled={sorting}
            className="bg-gray-800/80 border border-gray-700 rounded-lg px-2 sm:px-3 py-1.5 text-white text-xs sm:text-sm focus:border-cyan-500 focus:outline-none disabled:opacity-50 transition-all"
          >
            <option value="bubble">Bubble Sort</option>
            <option value="quick">Quick Sort</option>
            <option value="merge">Merge Sort</option>
          </select>

          {/* Speed Control */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-gray-400 font-medium whitespace-nowrap">
              Speed: <span className="text-cyan-400">{speed}%</span>
            </label>
            <input
              type="range"
              min="1"
              max="100"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              disabled={sorting}
              className="w-24 accent-cyan-500 disabled:opacity-50"
            />
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-gray-700"></div>

          {/* Action Buttons */}
          {!sorting ? (
            <>
              <button
                onClick={startSorting}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-4 py-1.5 rounded-lg flex items-center gap-2 transition-all shadow-lg hover:shadow-cyan-500/50 text-sm font-medium"
              >
                <FiPlay size={14} />
                Sort
              </button>
              <button
                onClick={resetArray}
                className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all text-sm"
              >
                <FiRotateCw size={14} />
                Reset
              </button>
              <button
                onClick={generateArray}
                className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all text-sm"
              >
                <FiShuffle size={14} />
                Shuffle
              </button>
            </>
          ) : (
            <button
              onClick={stopSorting}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-4 py-1.5 rounded-lg flex items-center gap-2 transition-all shadow-lg hover:shadow-red-500/50 text-sm font-medium"
            >
              <FiPause size={14} />
              Stop
            </button>
          )}
        </div>

        {/* Info Banner */}
        <div className="mb-4 p-3 glass rounded-lg border border-cyan-500/20">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">
              Array Size: <span className="text-white font-semibold">{array.length}</span> elements
            </span>
            <span className="text-gray-400">
              {sorting ? (
                <span className="text-cyan-400 font-medium">● Sorting in progress...</span>
              ) : (
                <span className="text-gray-500">Ready to sort</span>
              )}
            </span>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 min-h-[400px] flex items-end justify-center gap-1">
          {array.map((value, idx) => (
            <motion.div
              key={idx}
              layout
              className="flex-1 rounded-t transition-all duration-200"
              style={{
                height: `${value}px`,
                backgroundColor: sorted.includes(idx)
                  ? '#10b981' // green - sorted
                  : comparing.includes(idx)
                  ? '#3b82f6' // blue - comparing
                  : '#6b7280', // gray - default
                boxShadow: comparing.includes(idx) ? '0 0 10px rgba(59, 130, 246, 0.5)' : 'none'
              }}
            />
          ))}
        </div>

        {/* Legend */}
        <div className="flex gap-6 mt-4 justify-center text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-500 rounded shadow-sm"></div>
            <span className="text-gray-400">Unsorted</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded shadow-sm"></div>
            <span className="text-gray-400">Comparing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded shadow-sm"></div>
            <span className="text-gray-400">Sorted</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SortingVisualizer;
