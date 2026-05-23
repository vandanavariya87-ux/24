'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Calculator, 
  ChevronRight, 
  Search, 
  Info, 
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { formatCurrency, formatNumber, cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

// Mock GST Rate Data for Indian Context
const gstRateCategories = [
  { category: 'Essential Goods', items: 'Rice, wheat, milk, fruits, vegetables', rate: 0 },
  { category: 'Commonly Used Items', items: 'Sugar, tea, coffee, edible oil, coal', rate: 5 },
  { category: 'Standard Items I', items: 'Butter, cheese, almonds, mobiles, computers', rate: 12 },
  { category: 'Standard Items II', items: 'Hair oil, soaps, toothpaste, furniture, capital goods', rate: 18 },
  { category: 'Luxury/Demerit Goods', items: 'Aerated drinks, automobiles, tobacco, ACs', rate: 28 },
  { category: 'Real Estate (Construction)', items: 'Residential construction under prime projects', rate: 5 },
  { category: 'Real Estate (Non-Affordable)', items: 'Other residential construction', rate: 12 },
];

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", 
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", 
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", 
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Chandigarh", "Jammu & Kashmir"
];

export default function SalesTaxCalculatorPage() {
  const tool = toolsData.find(t => t.slug === 'sales-tax-calculator')!;
  
  const [amount, setAmount] = useState<string>('10000');
  const [selectedRate, setSelectedRate] = useState<number>(18);
  const [state, setState] = useState<string>('Maharashtra');
  const [isInterState, setIsInterState] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const numAmount = parseFloat(amount) || 0;

  const results = useMemo(() => {
    const taxAmount = (numAmount * selectedRate) / 100;
    const totalAmount = numAmount + taxAmount;
    
    return {
      baseAmount: numAmount,
      taxAmount,
      totalAmount,
      cgst: !isInterState ? taxAmount / 2 : 0,
      sgst: !isInterState ? taxAmount / 2 : 0,
      igst: isInterState ? taxAmount : 0
    };
  }, [numAmount, selectedRate, isInterState]);

  const filteredCategories = gstRateCategories.filter(cat => 
    cat.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.items.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/tools" className="hover:text-primary transition-colors">Tools</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 uppercase">Sales Tax (GST) Calculator</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Tool Section */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta">
                Sales Tax (GST) Calculator
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Quickly calculate GST amounts for any transaction in India. Includes CGST, SGST, and IGST breakdowns based on location.
              </p>
            </div>

            <AdUnit variant="banner" slot="tool-top-banner" />

            {/* Main Calculator Card */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden">
              <div className="p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  
                  {/* Inputs */}
                  <div className="space-y-8">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Amount (₹)</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                          <span className="text-xl font-bold">₹</span>
                        </div>
                        <input
                          type="number"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-5 pl-12 pr-6 text-xl font-bold text-slate-900 focus:border-primary focus:bg-white transition-all outline-none"
                          placeholder="0.00"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">GST Rate (%)</label>
                      <div className="grid grid-cols-3 gap-3">
                        {[5, 12, 18, 28].map((rate) => (
                          <button
                            key={rate}
                            onClick={() => setSelectedRate(rate)}
                            className={cn(
                              "py-4 rounded-2xl font-bold transition-all border-2",
                              selectedRate === rate 
                                ? "bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-105" 
                                : "bg-white border-slate-100 text-slate-600 hover:border-slate-300"
                            )}
                          >
                            {rate}%
                          </button>
                        ))}
                        <div className="relative col-span-2">
                           <input
                            type="number"
                            placeholder="Custom"
                            onChange={(e) => setSelectedRate(Number(e.target.value))}
                            className={cn(
                              "w-full py-4 px-6 rounded-2xl font-bold border-2 transition-all outline-none",
                              ![5, 12, 18, 28].includes(selectedRate)
                                ? "border-primary bg-white text-primary"
                                : "border-slate-100 bg-slate-50 text-slate-600"
                            )}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-slate-900">Inter-state Transaction?</p>
                          <p className="text-xs text-slate-400">IGST will be applied instead of CGST+SGST</p>
                        </div>
                        <button
                          onClick={() => setIsInterState(!isInterState)}
                          className={cn(
                            "w-12 h-6 rounded-full transition-all relative",
                            isInterState ? "bg-primary" : "bg-slate-300"
                          )}
                        >
                          <div className={cn(
                            "absolute top-1 w-4 h-4 rounded-full bg-white transition-all",
                            isInterState ? "left-7" : "left-1"
                          )} />
                        </button>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Destination State</label>
                        <select 
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 font-bold text-slate-700 focus:border-primary transition-all outline-none"
                        >
                          {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="bg-slate-900 rounded-[2rem] p-10 text-white space-y-10 flex flex-col justify-center">
                    <div className="space-y-2">
                      <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Total Tax Amount</p>
                      <h2 className="text-5xl font-black font-plus-jakarta text-accent">
                        {formatCurrency(results.taxAmount)}
                      </h2>
                    </div>

                    <div className="space-y-6">
                      <div className="flex justify-between items-end border-b border-white/10 pb-4">
                         <div className="space-y-1">
                            <p className="text-xs font-bold text-white/50 uppercase tracking-widest">Base Amount</p>
                            <p className="text-xl font-bold">{formatCurrency(results.baseAmount)}</p>
                         </div>
                         <ArrowRight className="w-5 h-5 text-white/20 mb-2" />
                      </div>

                      <div className="grid grid-cols-2 gap-8">
                         {!isInterState ? (
                           <>
                             <div className="space-y-1">
                                <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest">CGST ({selectedRate/2}%)</p>
                                <p className="text-lg font-bold">{formatCurrency(results.cgst)}</p>
                             </div>
                             <div className="space-y-1">
                                <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest">SGST ({selectedRate/2}%)</p>
                                <p className="text-lg font-bold">{formatCurrency(results.sgst)}</p>
                             </div>
                           </>
                         ) : (
                           <div className="space-y-1 col-span-2">
                              <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest">IGST ({selectedRate}%)</p>
                              <p className="text-lg font-bold">{formatCurrency(results.igst)}</p>
                           </div>
                         )}
                      </div>

                      <div className="pt-6 border-t border-white/20">
                         <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1">Total Payable</p>
                         <p className="text-3xl font-black text-white">{formatCurrency(results.totalAmount)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* GST Rate Finder */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-slate-900">GST Rate Finder</h3>
                  <p className="text-slate-500 text-sm">Quickly find the GST rate applicable for common goods and services.</p>
                </div>
                <div className="relative flex-1 md:max-w-xs">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-100">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Category</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Inclusions</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredCategories.map((cat, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-5 font-bold text-slate-700 text-sm">{cat.category}</td>
                        <td className="px-6 py-5 text-slate-500 text-xs leading-relaxed max-w-xs">{cat.items}</td>
                        <td className="px-6 py-5 text-right">
                          <button 
                            onClick={() => setSelectedRate(cat.rate)}
                            className="bg-slate-900 text-white font-black text-xs px-3 py-1.5 rounded-lg hover:bg-primary transition-colors"
                          >
                            {cat.rate}%
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <AdUnit variant="banner" slot="tool-bottom-banner" />

            {/* SEO Content Section */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8">
              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Understanding Sales Tax (GST) in India</h2>
                <div className="whitespace-pre-wrap text-slate-600 leading-relaxed">
                  {tool.description}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-100">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-slate-900">Input Tax Credit</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">Businesses can claim credit for GST paid on purchases, reducing their overall tax liability.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-slate-900">Compliance First</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">Our calculator follows the latest GST guidelines to ensure your calculations are accurate.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-slate-900 rounded-[2rem] p-8 text-white space-y-8">
              <h3 className="text-lg font-bold font-plus-jakarta">Why accuracy matters?</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Zap className="w-5 h-5 text-accent shrink-0" />
                  <p className="text-sm text-slate-300 leading-relaxed">Avoid penalties by calculating exact CGST, SGST, and IGST breakdowns.</p>
                </div>
                <div className="flex gap-4">
                  <Globe className="w-5 h-5 text-accent shrink-0" />
                  <p className="text-sm text-slate-300 leading-relaxed">One-nation, One-tax implies unified calculations across state borders.</p>
                </div>
              </div>
              <Link 
                href="/tools/invoice-generator"
                className="block w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl text-center text-sm font-bold transition-all border border-white/10"
              >
                Try the Invoice Generator →
              </Link>
            </div>

            <AdUnit variant="sidebar" slot="tool-sidebar-ad" />

            <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
              <h3 className="text-lg font-bold text-slate-900">Related Tools</h3>
              <div className="space-y-4">
                {toolsData.filter(t => t.category === 'tax' && t.slug !== 'sales-tax-calculator').slice(0, 4).map(t => (
                  <Link 
                    key={t.slug} 
                    href={`/tools/${t.slug}`}
                    className="flex items-center justify-between group p-2 hover:bg-slate-50 rounded-xl transition-colors"
                  >
                    <span className="text-sm font-medium text-slate-600 group-hover:text-primary transition-colors">{t.name}</span>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
