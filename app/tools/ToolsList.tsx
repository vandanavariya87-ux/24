'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { 
  Search, 
  Calculator, 
  Receipt, 
  FileText, 
  TrendingUp, 
  Percent, 
  Sparkles, 
  Clock, 
  QrCode, 
  ShieldCheck, 
  PenTool, 
  Globe, 
  Image as ImageIcon,
  CheckCircle2,
  PieChart,
  BarChart2,
  ChevronRight,
  Settings,
  ArrowRight
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

// Icon Registry for Mapping String to Component
const iconMap: Record<string, any> = {
  Calculator,
  Receipt,
  FileText,
  TrendingUp,
  Percent,
  Sparkles,
  Clock,
  QrCode,
  ShieldCheck,
  PenTool,
  Globe,
  Image: ImageIcon,
  CheckCircle2,
  PieChart,
  BarChart2,
  Settings
};

const categories = [
  { id: 'all', name: 'All Tools' },
  { id: 'finance', name: 'Finance' },
  { id: 'business', name: 'Business' },
  { id: 'writing', name: 'Writing' },
  { id: 'ai', name: 'AI' },
  { id: 'utility', name: 'Utility' },
  { id: 'tax', name: 'Tax' },
];

export default function ToolsList() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // Sync category state only when param changes to a new value
  useEffect(() => {
    if (categoryParam && categoryParam !== activeCategory) {
      setActiveCategory(categoryParam);
    }
  }, [categoryParam, activeCategory]);

  const filteredTools = useMemo(() => {
    return toolsData.filter((tool) => {
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            tool.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'all' || tool.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Header Section */}
      <section className="bg-white border-b border-slate-200 pt-16 pb-12 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 font-plus-jakarta tracking-tight">
            Free Business Tools
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Professional calculators, AI generators, and utilities designed for Indian entrepreneurs. Simplified productivity by Om Shree Sales Corporation.
          </p>
          
          <div className="max-w-xl mx-auto relative mt-8 group">
            <input 
              type="text" 
              placeholder="Search 20+ tools..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 rounded-full border border-slate-200 shadow-lg outline-none focus:ring-2 focus:ring-primary/20 text-sm pl-12 bg-white transition-all group-hover:border-primary/30"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
            {searchQuery && (
               <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600"
               >
                 CLEAR
               </button>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start overflow-x-auto pb-4 gap-2 no-scrollbar mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all border",
                activeCategory === cat.id 
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105" 
                  : "bg-white text-slate-500 border-slate-100 hover:border-slate-200 hover:bg-slate-50"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Count and Ad */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <p className="text-slate-500 font-medium">
            Showing <span className="text-primary font-bold">{filteredTools.length}</span> free tools
          </p>
          <div className="w-full md:w-auto">
             <AdUnit variant="banner" slot="tools-listing-top" className="h-[60px] opacity-70" />
          </div>
        </div>

        {/* Tool Grid */}
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTools.map((tool) => {
              const Icon = iconMap[tool.iconName] || Calculator;
              return (
                <Link 
                  key={tool.id}
                  href={`/tools/${tool.slug}`}
                  className="tool-card group flex flex-col items-start h-full"
                >
                  <div className="flex justify-between items-start w-full mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-primary/10 transition-colors shadow-inner">
                      <Icon className="w-6 h-6 text-slate-400 group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      {tool.popular && (
                        <span className="bg-accent text-white text-[10px] font-extrabold px-2 py-0.5 rounded shadow-sm flex items-center gap-1">
                          <CheckCircle2 className="w-2.5 h-2.5" /> POPULAR
                        </span>
                      )}
                      {tool.isAI && (
                        <span className="bg-purple-100 text-purple-600 border border-purple-200 text-[10px] font-extrabold px-2 py-0.5 rounded flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5" /> AI TOOL
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{tool.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-8 flex-grow">
                    {tool.shortDescription}
                  </p>
                  
                  <div className="flex justify-between items-center w-full pt-4 border-t border-slate-50 mt-auto">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{tool.category}</span>
                    <span className="text-primary font-bold text-sm inline-flex items-center group-hover:translate-x-1 transition-transform">
                      Open Tool <ChevronRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center space-y-4">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
              <Search className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold">No tools found</h3>
            <p className="text-slate-500">Try adjusting your search or category filters.</p>
            <button 
              onClick={() => {setSearchQuery(''); setActiveCategory('all');}}
              className="text-primary font-bold hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom Ad and Footer Note */}
        <div className="mt-20 space-y-12 text-center">
          <AdUnit variant="banner" slot="tools-listing-bottom" />
          
          <div className="bg-white rounded-3xl p-12 border border-slate-100 shadow-inner max-w-4xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Cant find what your looking for?</h2>
            <p className="text-slate-500">
              We are constantly adding new tools to our library. Send us a suggestion and we might build it!
            </p>
            <Link href="/contact" className="btn-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
