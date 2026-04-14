import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Flame, Droplets, Zap } from 'lucide-react';

const Dashboard = () => {
  const [data, setData] = useState({
    summary: { calories: 1250, protein: 45, carbs: 120, fats: 32 },
    targets: { calories: 2000, protein: 120, carbs: 250, fats: 65 },
    logs: [
      { id: 1, foodName: 'Avocado Toast', calories: 350, time: '8:30 AM', type: 'Breakfast' },
      { id: 2, foodName: 'Mediterranean Salad', calories: 450, time: '1:15 PM', type: 'Lunch' },
      { id: 3, foodName: 'Greek Yogurt & Berries', calories: 220, time: '4:00 PM', type: 'Snack' }
    ]
  });

  const calProgress = (data.summary.calories / data.targets.calories) * 100;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-gray-400 text-sm font-medium">Tuesday, 14 April</h2>
          <h1 className="text-3xl font-display font-bold text-gray-900">Good Morning, Heet</h1>
        </div>
        <div className="w-12 h-12 bg-green-100 rounded-full border-2 border-white shadow-sm overflow-hidden">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Heet" alt="Avatar" />
        </div>
      </div>

      {/* Macro Visualization */}
      <section className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-50 flex flex-col items-center">
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-100" />
            <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" 
              strokeDasharray={552} strokeDashoffset={552 - (552 * calProgress) / 100}
              strokeLinecap="round" className="text-primary transition-all duration-1000" />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-4xl font-display font-bold text-gray-900">{data.summary.calories}</span>
            <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">kcal left</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8 w-full mt-10">
          <MacroItem label="Protein" current={data.summary.protein} target={data.targets.protein} unit="g" icon={<Zap size={14} />} color="bg-blue-500" />
          <MacroItem label="Carbs" current={data.summary.carbs} target={data.targets.carbs} unit="g" icon={<Flame size={14} />} color="bg-orange-400" />
          <MacroItem label="Fats" current={data.summary.fats} target={data.targets.fats} unit="g" icon={<Droplets size={14} />} color="bg-yellow-400" />
        </div>
      </section>

      {/* Habit Insight */}
      <div className="bg-secondary/10 p-5 rounded-3xl border border-secondary/20 flex items-center gap-4">
        <div className="bg-secondary p-3 rounded-2xl text-white">
          <Activity size={20} />
        </div>
        <div>
          <p className="text-sm font-bold text-secondary-900">Consistency is key!</p>
          <p className="text-xs text-gray-600">You've logged 5 days in a row. 🔥</p>
        </div>
      </div>

      {/* Feed */}
      <section className="space-y-4 pb-8">
        <h3 className="text-xl font-display font-bold px-2">Today's Meals</h3>
        {data.logs.map((log) => (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} key={log.id} 
            className="group relative bg-white p-4 rounded-3xl shadow-sm border border-gray-50 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-surface rounded-2xl overflow-hidden shadow-inner flex items-center justify-center text-2xl">
              {log.type === 'Breakfast' ? '🥣' : log.type === 'Lunch' ? '🥗' : '🍎'}
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-900">{log.foodName}</h4>
              <p className="text-xs text-gray-400 font-medium">{log.time} • {log.type}</p>
            </div>
            <div className="text-right">
              <span className="text-lg font-display font-bold text-primary">{log.calories}</span>
              <span className="text-[10px] text-gray-400 block uppercase font-bold">kcal</span>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

const MacroItem = ({ label, current, target, unit, icon, color }) => (
  <div className="flex flex-col items-center gap-2">
    <div className={`w-8 h-8 ${color} rounded-full flex items-center justify-center text-white shadow-sm`}>
      {icon}
    </div>
    <div className="text-center italic">
      <span className="text-sm font-bold block">{current}{unit}</span>
      <span className="text-[10px] text-gray-400 uppercase font-black">Goal {target}{unit}</span>
    </div>
  </div>
);

export default Dashboard;
