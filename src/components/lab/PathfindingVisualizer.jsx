import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiRotateCw, FiTrash2 } from 'react-icons/fi';

const PathfindingVisualizer = ({ onClose }) => {
  const ROWS = 20;
  const COLS = 40;
  
  const [grid, setGrid] = useState([]);
  const [start, setStart] = useState({ row: 10, col: 5 });
  const [end, setEnd] = useState({ row: 10, col: 35 });
  const [isDrawing, setIsDrawing] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [visitedNodes, setVisitedNodes] = useState(new Set());
  const [path, setPath] = useState([]);

  // Initialize grid
  useEffect(() => {
    const newGrid = [];
    for (let row = 0; row < ROWS; row++) {
      const currentRow = [];
      for (let col = 0; col < COLS; col++) {
        currentRow.push({
          row,
          col,
          isWall: false,
        });
      }
      newGrid.push(currentRow);
    }
    setGrid(newGrid);
  }, []);

  const toggleWall = (row, col) => {
    if ((row === start.row && col === start.col) || (row === end.row && col === end.col)) return;
    
    const newGrid = grid.map(r => r.map(node => ({ ...node })));
    newGrid[row][col].isWall = !newGrid[row][col].isWall;
    setGrid(newGrid);
  };

  const handleMouseDown = (row, col) => {
    setIsDrawing(true);
    toggleWall(row, col);
  };

  const handleMouseEnter = (row, col) => {
    if (isDrawing) {
      toggleWall(row, col);
    }
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  const clearGrid = () => {
    const newGrid = grid.map(row =>
      row.map(node => ({ ...node, isWall: false }))
    );
    setGrid(newGrid);
    setVisitedNodes(new Set());
    setPath([]);
  };

  const clearPath = () => {
    setVisitedNodes(new Set());
    setPath([]);
  };

  // A* Algorithm
  const runAStar = async () => {
    setIsRunning(true);
    clearPath();

    const openSet = [start];
    const cameFrom = new Map();
    const gScore = new Map();
    const fScore = new Map();
    const visited = new Set();

    gScore.set(`${start.row},${start.col}`, 0);
    fScore.set(`${start.row},${start.col}`, heuristic(start, end));

    while (openSet.length > 0) {
      // Find node with lowest fScore
      let current = openSet[0];
      let currentIdx = 0;
      for (let i = 1; i < openSet.length; i++) {
        const key = `${openSet[i].row},${openSet[i].col}`;
        const currentKey = `${current.row},${current.col}`;
        if ((fScore.get(key) || Infinity) < (fScore.get(currentKey) || Infinity)) {
          current = openSet[i];
          currentIdx = i;
        }
      }

      if (current.row === end.row && current.col === end.col) {
        // Reconstruct path
        const finalPath = [];
        let temp = current;
        while (temp) {
          finalPath.unshift(temp);
          temp = cameFrom.get(`${temp.row},${temp.col}`);
        }
        setPath(finalPath);
        setIsRunning(false);
        return;
      }

      openSet.splice(currentIdx, 1);
      const currentKey = `${current.row},${current.col}`;
      visited.add(currentKey);
      setVisitedNodes(new Set(visited));
      
      await new Promise(resolve => setTimeout(resolve, 10));

      // Check neighbors
      const neighbors = getNeighbors(current);
      for (const neighbor of neighbors) {
        const neighborKey = `${neighbor.row},${neighbor.col}`;
        
        if (visited.has(neighborKey)) continue;
        if (grid[neighbor.row][neighbor.col].isWall) continue;

        const tentativeGScore = (gScore.get(currentKey) || Infinity) + 1;

        if (!openSet.some(n => n.row === neighbor.row && n.col === neighbor.col)) {
          openSet.push(neighbor);
        } else if (tentativeGScore >= (gScore.get(neighborKey) || Infinity)) {
          continue;
        }

        cameFrom.set(neighborKey, current);
        gScore.set(neighborKey, tentativeGScore);
        fScore.set(neighborKey, tentativeGScore + heuristic(neighbor, end));
      }
    }

    setIsRunning(false);
  };

  const heuristic = (a, b) => {
    return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
  };

  const getNeighbors = (node) => {
    const neighbors = [];
    const { row, col } = node;

    if (row > 0) neighbors.push({ row: row - 1, col });
    if (row < ROWS - 1) neighbors.push({ row: row + 1, col });
    if (col > 0) neighbors.push({ row, col: col - 1 });
    if (col < COLS - 1) neighbors.push({ row, col: col + 1 });

    return neighbors;
  };

  const getCellColor = (row, col) => {
    if (row === start.row && col === start.col) return '#10b981'; // green - start
    if (row === end.row && col === end.col) return '#ef4444'; // red - end
    if (grid[row] && grid[row][col] && grid[row][col].isWall) return '#374151'; // gray - wall
    if (path.some(p => p.row === row && p.col === col)) return '#a78bfa'; // purple - path
    if (visitedNodes.has(`${row},${col}`)) return '#3b82f6'; // blue - visited
    return '#1f2937'; // dark gray - default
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
        className="glass-strong rounded-2xl p-4 sm:p-6 max-w-4xl w-full border border-white/10 max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-start gap-2 mb-4 sm:mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">A* Pathfinding Visualizer</h2>
            <p className="text-gray-400 text-xs sm:text-sm hidden sm:block">Click and drag to draw walls, then watch A* find the shortest path</p>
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
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <button
            onClick={runAStar}
            disabled={isRunning}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:from-gray-700 disabled:to-gray-700 text-white px-4 py-1.5 rounded-lg flex items-center gap-2 transition-all shadow-lg hover:shadow-cyan-500/50 disabled:shadow-none disabled:opacity-50 text-sm font-medium"
          >
            <FiPlay size={14} />
            {isRunning ? 'Finding...' : 'Find Path'}
          </button>
          <button
            onClick={clearPath}
            disabled={isRunning}
            className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all disabled:opacity-50 text-sm"
          >
            <FiRotateCw size={14} />
            Clear Path
          </button>
          <button
            onClick={clearGrid}
            disabled={isRunning}
            className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all disabled:opacity-50 text-sm"
          >
            <FiTrash2 size={14} />
            Clear Walls
          </button>
          
          {/* Divider */}
          <div className="h-6 w-px bg-gray-700"></div>
          
          {/* Instructions */}
          <p className="text-xs text-gray-400">
            <span className="text-cyan-400 font-medium">Tip:</span> Click and drag to draw walls
          </p>
        </div>

        {/* Grid */}
        <div 
          className="inline-block bg-gray-900/50 p-4 rounded-xl border border-gray-800"
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {grid.map((row, rowIdx) => (
            <div key={rowIdx} className="flex">
              {row.map((node, colIdx) => (
                <div
                  key={`${rowIdx}-${colIdx}`}
                  className="w-4 h-4 border border-gray-800 cursor-pointer transition-colors duration-100"
                  style={{ backgroundColor: getCellColor(rowIdx, colIdx) }}
                  onMouseDown={() => handleMouseDown(rowIdx, colIdx)}
                  onMouseEnter={() => handleMouseEnter(rowIdx, colIdx)}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex gap-6 mt-4 text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-gray-400">Start</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-gray-400">End</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-700 rounded"></div>
            <span className="text-gray-400">Wall</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-gray-400">Visited</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-400 rounded"></div>
            <span className="text-gray-400">Path</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PathfindingVisualizer;
