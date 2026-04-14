import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import FoodLogger from './pages/FoodLogger';
import SmartCoach from './pages/SmartCoach';

// Placeholder pages for incomplete features
const Placeholder = ({ title }) => (
  <div className="h-full flex flex-col items-center justify-center text-center p-8">
     <div className="w-20 h-20 bg-green-50 text-primary rounded-full flex items-center justify-center mb-6">
       <span className="text-4xl text-primary font-bold">{title[0]}</span>
     </div>
     <h1 className="text-2xl font-display font-bold text-gray-900 mb-2">{title}</h1>
     <p className="text-gray-500">This organic section is currently being harvested. Check back soon!</p>
  </div>
);

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/log" element={<FoodLogger />} />
          <Route path="/coach" element={<SmartCoach />} />
          <Route path="/plan" element={<Placeholder title="Meal Planner" />} />
          <Route path="/profile" element={<Placeholder title="User Profile" />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
