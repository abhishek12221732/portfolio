// src/components/AnimatedCode.jsx (or wherever you prefer)
import React from 'react';
import SyntaxHighlighter from 'react-syntax-highlighter';
// Choose a theme you like: https://github.com/react-syntax-highlighter/react-syntax-highlighter/blob/master/AVAILABLE_STYLES_HLJS.MD
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';

const AnimatedCode = () => {
  // Example code snippet (You can change this!)
  const codeString = `
import React from 'react';

function Welcome({ name }) {
  return (
    <div className="greeting">
      Hello, {name}! 👋
      <br />
      Welcome to the portfolio.
    </div>
  );
}

export default Welcome;
  `;

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-700 p-4 rounded-lg shadow-xl w-full text-sm font-mono overflow-hidden">
      {/* Faux window bar */}
      <div className="flex items-center mb-3 pb-2 border-b border-gray-700">
        <div className="w-3 h-3 rounded-full bg-red-500 mr-1.5"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500 mr-1.5"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
        <span className="ml-auto text-xs text-gray-400">code_snippet.jsx</span>
      </div>
      {/* Code Highlighter */}
      <SyntaxHighlighter
        language="javascript" // Or python, java, etc.
        style={atomOneDark} // Apply the imported theme
        customStyle={{
          background: 'transparent', // Use the parent div's background
          padding: '0',              // Remove default padding
          margin: '0',               // Remove default margin
          overflow: 'hidden',        // Hide internal scrollbars if any
          fontSize: '0.8rem',        // Adjust font size if needed
          lineHeight: '1.4',         // Adjust line height
        }}
        wrapLines={true}    // Wrap long lines
        showLineNumbers={false} // Set to true if you want line numbers
      >
        {codeString.trim()} {/* Trim leading/trailing whitespace */}
      </SyntaxHighlighter>
    </div>
  );
};

export default AnimatedCode;