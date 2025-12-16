import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50 border-b border-gray-100">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo Text/Image Area */}
        <a href="#hero" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <img 
            src="https://ibb.co/27WqrgqH" 
            alt="Mapeia Ser-Tão" 
            className="h-12 w-auto object-contain"
          />
          <div className="font-display font-bold text-xl text-mapeia-green tracking-tight hidden sm:block">
            Mapeia <span className="text-mapeia-red">Ser-Tão</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              className="text-mapeia-text font-medium hover:text-mapeia-green transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-mapeia-green"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 absolute w-full shadow-lg">
          <div className="flex flex-col space-y-4 px-6">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                className="text-mapeia-text font-medium hover:text-mapeia-green"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};