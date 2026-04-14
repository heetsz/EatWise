import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [health, setHealth] = useState('Loading...');

  useEffect(() => {
    // Check backend health
    axios.get('/api/health')
      .then(response => {
        setHealth(response.data.message);
      })
      .catch(error => {
        console.error("Error fetching backend health:", error);
        setHealth('Error: Backend not responding');
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mb-6 shadow-inner">
          <span className="text-4xl">🥗</span>
        </div>
        <h1 className="text-4xl font-display font-semibold text-gray-900 mb-2">EatWise</h1>
        <p className="text-lg text-gray-500 mb-8 font-sans">Fresh & Balanced AI Tracking</p>
        
        <div className="w-full bg-surface p-4 rounded-xl mb-6">
          <p className="text-sm text-gray-500 font-semibold mb-1 uppercase tracking-wider">Backend Status</p>
          <div className="flex items-center justify-center space-x-2">
            <span className={`w-3 h-3 rounded-full ${health.includes('running') ? 'bg-primary' : 'bg-secondary'}`}></span>
            <span className="font-medium text-gray-800">{health}</span>
          </div>
        </div>
        
        <button className="w-full py-4 bg-primary hover:bg-green-600 text-white font-semibold rounded-full transition-colors shadow-sm">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
