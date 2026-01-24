import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import HomePage from './components/HomePage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProjectDetail from './pages/ProjectDetail';
import Lab from './components/Lab';

import Timeline from './components/Timeline';


function App() {
  return (
    <Router basename="/portfolio">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/lab" element={<Lab />} />
        
        <Route path="/timeline" element={<Timeline />} />
      </Routes>
    </Router>
  );
}

export default App
