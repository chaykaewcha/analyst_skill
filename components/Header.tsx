
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-white p-2 rounded-lg">
            <i className="fas fa-running text-blue-700 text-2xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">SSAS</h1>
            <p className="text-xs text-blue-100 uppercase tracking-widest">Sports Skill Analysis System</p>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="flex items-center space-x-4 text-sm font-medium">
            <span className="bg-blue-600 px-3 py-1 rounded-full text-blue-50">v2.5 Flash AI</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
