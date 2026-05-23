'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, BarChart3, Search, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const toolsCategories = [
  { name: 'All Tools', href: '/tools' },
  { name: 'GST Calculator', href: '/tools/gst-calculator' },
  { name: 'EMI Calculator', href: '/tools/emi-calculator' },
  { name: 'Invoice Generator', href: '/tools/invoice-generator' },
  { name: 'Business Name Generator', href: '/tools/business-name-generator' },
  { name: 'ROI Calculator', href: '/tools/roi-calculator' },
  { name: 'QR Code Generator', href: '/tools/qr-code-generator' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showToolsDropdown, setShowToolsDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-16 flex items-center justify-between px-4 sm:px-8 bg-white border-b border-slate-200 shadow-sm',
        scrolled ? 'py-0' : 'py-2'
      )}
    >
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center h-full">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg group-hover:rotate-6 transition-transform">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold leading-none">
              <span className="text-primary font-plus-jakarta">Om Shree</span>{' '}
              <span className="text-accent font-plus-jakarta">Sales Corp</span>
            </span>
            <span className="text-[9px] uppercase tracking-wider font-semibold opacity-60 text-slate-500">Smart Tools for Smart Business</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-primary hover:opacity-80 transition-opacity">Home</Link>
          
          {/* Tools Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setShowToolsDropdown(true)}
            onMouseLeave={() => setShowToolsDropdown(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-primary transition-colors cursor-pointer">
              <span>Tools</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            
            <AnimatePresence>
              {showToolsDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden"
                >
                  <div className="py-2">
                    {toolsCategories.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/about" className="text-sm font-medium text-slate-700 hover:text-primary transition-colors">About</Link>
          <Link href="/contact" className="text-sm font-medium text-slate-700 hover:text-primary transition-colors">Contact</Link>
          
          <Link 
            href="/tools" 
            className="bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold shadow-md hover:bg-blue-700 transition-all"
          >
            All Tools
          </Link>
        </nav>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:text-primary hover:bg-slate-100 transition-colors"
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-100 transition-colors">Home</Link>
              
              <div className="space-y-1">
                <p className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Business Tools</p>
                {toolsCategories.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-3 py-2 pl-6 rounded-md text-base font-medium text-slate-600 hover:text-primary hover:bg-slate-100 transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              
              <Link href="/about" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-100 transition-colors">About</Link>
              <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-100 transition-colors">Contact</Link>
              
              <Link 
                href="/tools" 
                className="block w-full text-center mt-4 btn-primary"
              >
                All Tools
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
