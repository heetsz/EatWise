import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, Check, Edit2, Loader2, Info } from 'lucide-react';

const FoodLogger = () => {
  const [step, setStep] = useState('camera'); // camera, analyzing, results
  const [image, setImage] = useState(null);
  const [results, setResults] = useState(null);

  const handleCapture = () => {
    setStep('analyzing');
    // Simulate AI analysis delay
    setTimeout(() => {
      setResults({
        name: 'Avocado Bagel',
        calories: 420,
        protein: 12,
        carbs: 58,
        fats: 18,
        portion: '1 piece'
      });
      setStep('results');
    }, 2500);
  };

  return (
    <div className="h-full flex flex-col relative -mt-8 -mx-5 overflow-hidden">
      <AnimatePresence mode="wait">
        {step === 'camera' && (
          <motion.div key="camera" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 bg-black relative flex items-center justify-center">
            <div className="absolute inset-x-8 top-12 text-white text-center">
              <p className="text-sm font-medium opacity-80 uppercase tracking-widest">AI Multimodal Scanner</p>
              <h2 className="text-2xl font-display font-bold">Focus on your plate</h2>
            </div>
            
            <div className="w-72 h-72 border-2 border-white/30 rounded-[3rem] relative">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-3xl -mt-1 -ml-1"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-3xl -mt-1 -mr-1"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-3xl -mb-1 -ml-1"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-3xl -mb-1 -mr-1"></div>
            </div>

            <button onClick={handleCapture} className="absolute bottom-12 w-20 h-20 bg-white rounded-full p-2 border-4 border-white/20 active:scale-90 transition-transform">
              <div className="w-full h-full bg-primary rounded-full flex items-center justify-center text-white">
                <Camera size={32} />
              </div>
            </button>
          </motion.div>
        )}

        {step === 'analyzing' && (
          <motion.div key="analyzing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center bg-surface p-12 text-center">
            <div className="relative mb-8">
              <div className="w-24 h-24 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-primary">
                <Loader2 size={32} className="animate-pulse" />
              </div>
            </div>
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">Analyzing...</h2>
            <p className="text-gray-500">Gemini is identifying the ingredients and calculating nutritional values.</p>
          </motion.div>
        )}

        {step === 'results' && (
          <motion.div key="results" initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex-1 bg-surface flex flex-col">
            <div className="h-64 bg-gray-200 relative">
               <img src="https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Captured food" />
               <button onClick={() => setStep('camera')} className="absolute top-6 left-6 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                 <X size={20} />
               </button>
            </div>
            
            <div className="flex-1 bg-white rounded-t-[3rem] -mt-10 p-8 shadow-2xl space-y-8 overflow-y-auto">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h2 className="text-3xl font-display font-bold text-gray-900">{results.name}</h2>
                  <Edit2 size={18} className="text-gray-300" />
                </div>
                <div className="flex items-center gap-2 text-primary bg-green-50 w-fit px-3 py-1 rounded-full text-xs font-bold">
                  <Info size={12} />
                  AI Suggested Guess
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface p-5 rounded-3xl">
                  <span className="text-gray-400 text-[10px] font-black uppercase block mb-1">Calories</span>
                  <span className="text-2xl font-display font-bold text-gray-900">{results.calories} kcal</span>
                </div>
                <div className="bg-surface p-5 rounded-3xl">
                  <span className="text-gray-400 text-[10px] font-black uppercase block mb-1">Portion</span>
                  <span className="text-2xl font-display font-bold text-gray-900">{results.portion}</span>
                </div>
              </div>

              <div className="space-y-4">
                <MacroBar label="Protein" value={results.protein} unit="g" icon={<Zap size={14} />} color="text-blue-500" progress={40} />
                <MacroBar label="Carbs" value={results.carbs} unit="g" icon={<Flame size={14} />} color="text-orange-400" progress={65} />
                <MacroBar label="Fats" value={results.fats} unit="g" icon={<Droplets size={14} />} color="text-yellow-400" progress={30} />
              </div>

              <button onClick={() => window.location.href = '/'} 
                className="w-full py-5 bg-primary hover:bg-green-600 text-white font-bold rounded-full transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-3">
                <Check size={24} />
                Confirm & Log Meal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MacroBar = ({ label, value, unit, icon, color, progress }) => (
  <div className="flex items-center gap-4">
    <div className={`${color} opacity-60`}>{icon}</div>
    <div className="flex-1">
      <div className="flex justify-between items-end mb-1">
        <span className="text-sm font-bold text-gray-800">{label}</span>
        <span className="text-sm font-medium text-gray-500">{value}{unit}</span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className={`h-full ${color.replace('text', 'bg')}`} />
      </div>
    </div>
  </div>
);

export default FoodLogger;
