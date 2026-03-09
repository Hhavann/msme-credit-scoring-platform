import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Bell, User } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="card flex items-center justify-between !rounded-none !border-x-0 !border-t-0 px-6 py-4 sticky top-0 z-50 bg-surface">
      <div className="flex items-center gap-2">
        <TrendingUp className="text-primary" size={28} />
        <Link to="/" className="text-h3 font-bold text-text">MSME Credit</Link>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 text-muted hover:text-primary transition-colors bg-transparent border-transparent">
          <Bell size={20} />
        </button>
        <div className="flex items-center gap-2 cursor-pointer p-1 pr-3 rounded-full hover:bg-background transition-colors border border-transparent">
          <div className="w-8 h-8 rounded-full bg-primary-light text-primary flex items-center justify-center">
            <User size={16} />
          </div>
          <span className="text-small font-medium hidden sm:block">Admin User</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
