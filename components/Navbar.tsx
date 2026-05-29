'use client';

import { useState } from 'react';

export default function Navbar() {
  const links = ['About', 'Skills', 'Projects', 'Contact'];
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-gray-900 border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-bold text-white text-base md:text-lg tracking-tight">
          Laiba{' '}
          <span className="text-emerald-500">Zaheer</span>{' '}
          <span className="text-gray-400 font-normal">Portfolio</span>
        </span>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8">
          {links.map((item) => (
            <a
              key={item}
              href={`/#${item.toLowerCase()}`}
              className="text-gray-400 hover:text-emerald-500 text-sm font-medium transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-gray-400 transition-transform duration-200 ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-gray-400 transition-opacity duration-200 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-gray-400 transition-transform duration-200 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800 px-6 py-4 flex flex-col gap-4">
          {links.map((item) => (
            <a
              key={item}
              href={`/#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-emerald-500 text-sm font-medium transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
