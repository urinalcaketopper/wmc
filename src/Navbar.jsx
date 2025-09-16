import React from 'react';

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white dark:bg-slate-900 shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <a href="/" className="text-2xl font-bold font-serif text-slate-900 dark:text-white">
              WillowMeCreations
            </a>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#amigurumi" className="text-slate-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-800 px-3 py-2 rounded-md text-sm font-medium">Amigurumi</a>
              <a href="#homeware" className="text-slate-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-800 px-3 py-2 rounded-md text-sm font-medium">Homeware</a>
              <a href="#custom" className="text-slate-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-800 px-3 py-2 rounded-md text-sm font-medium">Custom Orders</a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;