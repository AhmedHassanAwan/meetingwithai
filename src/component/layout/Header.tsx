'use client';

import { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';
import Button from '../shared/ui/Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav >
      <div className="container flex items-center justify-between py-8">
        {/* Logo */}
        <h2 className="text-h2 font-bold text-dark-900 tracking-tight">
          Lumen.io
        </h2>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-9 font-body text-[22px] text-neutral-900">
          <a href="#" className="flex items-center gap-1 hover:text-dark-900 transition duration-200">Use case</a>
          <a href="#" className="hover:text-dark-900 transition duration-200">Features</a>
          <a href="#" className="hover:text-dark-900 transition duration-200">Testimonials</a>
          <a href="#" className="hover:text-dark-900 transition duration-200">Contact Sales</a>
        </div>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Button />
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-dark-900">
            {isOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden container space-y-4 pb-6 font-body text-xl text-neutral-700 animate-fade-in-down">
          <a href="#" className="block hover:text-dark-900 transition">Use case</a>
          <a href="#" className="block hover:text-dark-900 transition">Features</a>
          <a href="#" className="block hover:text-dark-900 transition">Testimonials</a>
          <a href="#" className="block hover:text-dark-900 transition">Contact Sales</a>
          <div>
            <Button />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
