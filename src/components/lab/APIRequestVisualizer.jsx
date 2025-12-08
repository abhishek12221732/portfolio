import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiCopy, FiCheck } from 'react-icons/fi';

const APIRequestVisualizer = ({ onClose }) => {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('https://jsonplaceholder.typicode.com/users/1');
  const [requestBody, setRequestBody] = useState('');
  const [headers, setHeaders] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('response');
  const [copied, setCopied] = useState(false);
  const [requestFlow, setRequestFlow] = useState([]);

  const presetAPIs = [
    { name: 'Get User', method: 'GET', url: 'https://jsonplaceholder.typicode.com/users/1' },
    { name: 'Get Posts', method: 'GET', url: 'https://jsonplaceholder.typicode.com/posts' },
    { name: 'Create Post', method: 'POST', url: 'https://jsonplaceholder.typicode.com/posts', body: '{\n  "title": "My Post",\n  "body": "This is my post content",\n  "userId": 1\n}' },
    { name: 'Random User', method: 'GET', url: 'https://randomuser.me/api/' },
  ];

  const sendRequest = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);
    setRequestFlow(['Preparing request...', 'Sending request...']);

    try {
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(headers ? JSON.parse(headers) : {})
        }
      };

      if (method !== 'GET' && requestBody) {
        options.body = requestBody;
      }

      const startTime = Date.now();
      
      setTimeout(() => setRequestFlow(prev => [...prev, 'Waiting for response...']), 300);

      const res = await fetch(url, options);
      const data = await res.json();
      const endTime = Date.now();
      const duration = endTime - startTime;

      setRequestFlow(prev => [...prev, 'Response received!', `Completed in ${duration}ms`]);

      setResponse({
        status: res.status,
        statusText: res.statusText,
        headers: Object.fromEntries(res.headers.entries()),
        data,
        duration
      });
    } catch (err) {
      setError(err.message);
      setRequestFlow(prev => [...prev, `Error: ${err.message}`]);
    } finally {
      setLoading(false);
    }
  };

  const loadPreset = (preset) => {
    setMethod(preset.method);
    setUrl(preset.url);
    setRequestBody(preset.body || '');
    setHeaders('');
    setResponse(null);
    setError(null);
    setRequestFlow([]);
  };

  const copyResponse = () => {
    if (response) {
      navigator.clipboard.writeText(JSON.stringify(response.data, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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
        className="glass-strong rounded-2xl p-6 max-w-6xl w-full border border-white/10 max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">API Request Visualizer</h2>
            <p className="text-gray-400 text-sm">Visualize HTTP requests and responses in real-time</p>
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

        {/* Preset APIs */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {presetAPIs.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => loadPreset(preset)}
              className="px-3 py-1 glass rounded-lg text-sm text-gray-300 hover:text-white whitespace-nowrap transition-colors"
            >
              {preset.name}
            </button>
          ))}
        </div>

        {/* Request Builder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Request Configuration */}
          <div className="space-y-4">
            <div className="glass rounded-xl p-4">
              <h3 className="text-white font-semibold mb-3">Request</h3>
              
              {/* Method & URL */}
              <div className="flex gap-2 mb-3">
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-white text-sm focus:border-cyan-500 focus:outline-none"
                >
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                  <option value="PUT">PUT</option>
                  <option value="DELETE">DELETE</option>
                  <option value="PATCH">PATCH</option>
                </select>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter API URL..."
                  className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-white text-sm placeholder-gray-500 focus:border-cyan-500 focus:outline-none"
                />
              </div>

              {/* Headers */}
              <div className="mb-3">
                <label className="text-xs text-gray-400 mb-1 block font-medium">Headers (JSON)</label>
                <textarea
                  value={headers}
                  onChange={(e) => setHeaders(e.target.value)}
                  placeholder='{"Authorization": "Bearer token"}'
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500 focus:border-cyan-500 focus:outline-none font-mono"
                  rows="2"
                />
              </div>

              {/* Request Body */}
              {method !== 'GET' && (
                <div className="mb-3">
                  <label className="text-xs text-gray-400 mb-1 block font-medium">Request Body (JSON)</label>
                  <textarea
                    value={requestBody}
                    onChange={(e) => setRequestBody(e.target.value)}
                    placeholder='{"key": "value"}'
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500 focus:border-cyan-500 focus:outline-none font-mono"
                    rows="4"
                  />
                </div>
              )}

              {/* Send Button */}
              <button
                onClick={sendRequest}
                disabled={loading || !url}
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:from-gray-700 disabled:to-gray-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-cyan-500/50 disabled:shadow-none disabled:opacity-50 font-medium text-sm"
              >
                {loading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                    />
                    Sending Request...
                  </>
                ) : (
                  <>
                    <FiSend size={16} />
                    Send Request
                  </>
                )}
              </button>
            </div>

            {/* Request Flow */}
            {requestFlow.length > 0 && (
              <div className="glass rounded-xl p-4 border border-cyan-500/20">
                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                  Request Flow
                </h3>
                <div className="space-y-2">
                  {requestFlow.map((step, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-3 text-sm"
                    >
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-300">{step}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Response */}
          <div className="space-y-4">
            {response && (
              <div className="glass rounded-xl p-4 border border-green-500/20">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-white font-semibold flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    Response
                  </h3>
                  <button
                    onClick={copyResponse}
                    className="p-2 glass rounded-lg hover:bg-white/10 transition-all hover:scale-110"
                    title="Copy response"
                  >
                    {copied ? <FiCheck className="text-green-400" size={16} /> : <FiCopy className="text-gray-400 hover:text-white" size={16} />}
                  </button>
                </div>

                {/* Status */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className={`glass rounded-lg px-4 py-3 border ${response.status < 300 ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
                    <div className="text-xs text-gray-400 mb-1 font-medium">Status Code</div>
                    <div className={`font-bold text-lg ${response.status < 300 ? 'text-green-400' : 'text-red-400'}`}>
                      {response.status} {response.statusText}
                    </div>
                  </div>
                  <div className="glass rounded-lg px-4 py-3 border border-cyan-500/30 bg-cyan-500/5">
                    <div className="text-xs text-gray-400 mb-1 font-medium">Response Time</div>
                    <div className="font-bold text-lg text-cyan-400">{response.duration}ms</div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-3">
                  <button
                    onClick={() => setActiveTab('response')}
                    className={`px-4 py-2 rounded-lg text-sm transition-all font-medium ${
                      activeTab === 'response' 
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg' 
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    Response Body
                  </button>
                  <button
                    onClick={() => setActiveTab('headers')}
                    className={`px-4 py-2 rounded-lg text-sm transition-all font-medium ${
                      activeTab === 'headers' 
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg' 
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    Headers
                  </button>
                </div>

                {/* Content */}
                <div className="bg-gray-900/80 rounded-lg p-4 max-h-96 overflow-auto border border-gray-800">
                  <pre className="text-xs text-gray-300 font-mono whitespace-pre-wrap leading-relaxed">
                    {activeTab === 'response' 
                      ? JSON.stringify(response.data, null, 2)
                      : JSON.stringify(response.headers, null, 2)
                    }
                  </pre>
                </div>
              </div>
            )}

            {error && (
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass rounded-xl p-6 border-2 border-red-500/50 bg-red-500/5"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-red-400 font-semibold mb-1">Request Failed</h3>
                    <p className="text-gray-300 text-sm">{error}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {!response && !error && !loading && (
              <div className="glass rounded-xl p-12 text-center border border-gray-800">
                <div className="text-gray-600 mb-4">
                  <svg className="w-20 h-20 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-gray-400 font-medium">No response yet</p>
                <p className="text-gray-500 text-sm mt-2">Send a request to see the response data</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default APIRequestVisualizer;
