import React from 'react';

const Navbar = () => {
  const navItems = ['Projects', 'Skills', 'Contact'];

  return (
    <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 h-20 flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full flex justify-between items-center">
        <div className="text-2xl font-bold text-cyan-400">Ian.</div>
        
        <div className="flex gap-8">
          {navItems.map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-slate-300 hover:text-cyan-400 transition-colors font-medium cursor-pointer"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;