import React from 'react';
import { Home, Camera, Calendar, MessageSquare, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-surface flex flex-col max-w-md mx-auto relative shadow-2xl overflow-hidden">
      {/* Dynamic Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 pt-8 px-5">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-xl border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50">
        <NavLink to="/" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-gray-400'}`}>
          <Home size={24} />
          <span className="text-[10px] font-medium">Home</span>
        </NavLink>
        
        <NavLink to="/plan" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-gray-400'}`}>
          <Calendar size={24} />
          <span className="text-[10px] font-medium">Plan</span>
        </NavLink>
        
        {/* Large Central Action Button for Logger */}
        <NavLink to="/log" className="bg-primary p-4 rounded-full -mt-12 shadow-lg shadow-green-200 text-white border-4 border-surface active:scale-95 transition-transform">
          <Camera size={28} />
        </NavLink>

        <NavLink to="/coach" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-gray-400'}`}>
          <MessageSquare size={24} />
          <span className="text-[10px] font-medium">Coach</span>
        </NavLink>
        
        <NavLink to="/profile" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-gray-400'}`}>
          <User size={24} />
          <span className="text-[10px] font-medium">Profile</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default Layout;
