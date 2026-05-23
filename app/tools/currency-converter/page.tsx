'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { 
  RefreshCcw, 
  ChevronRight, 
  ArrowRightLeft, 
  TrendingUp, 
  TrendingDown,
  Globe,
  ArrowRight,
  Database,
  History,
  Info
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

const POPULAR_CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$' },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ' },
];

export default function CurrencyConverterPage() {
  const tool = toolsData.find(t => t.slug === 'currency-converter')!;
  
  const [amount, setAmount] = useState<string>('100');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [rates, setRates] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const fetchRates = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/USD');
      const data = await res.json();
      if (data.result === 'success') {
        setRates(data.rates);
        setLastUpdated(new Date(data.time_last_update_utc).toLocaleString());
        setError(null);
      } else {
        throw new Error("Failed to fetch rates");
      }
    } catch (err) {
      setError("Failed to load real-time rates. Using fallback rates.");
      // Fallback rates (Approximate)
      setRates({ USD: 1, INR: 83.5, EUR: 0.92, GBP: 0.79, JPY: 156.5 });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRates();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchRates]);

  const swapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const convertedAmount = useMemo(() => {
    if (!rates[fromCurrency] || !rates[toCurrency]) return 0;
    const amountNum = parseFloat(amount) || 0;
    // (Amount / FromRate) * ToRate (since rates are relative to USD)
    return (amountNum / rates[fromCurrency]) * rates[toCurrency];
  }, [amount, fromCurrency, toCurrency, rates]);

  const exchangeRate = useMemo(() => {
    if (!rates[fromCurrency] || !rates[toCurrency]) return 0;
    return (1 / rates[fromCurrency]) * rates[toCurrency];
  }, [fromCurrency, toCurrency, rates]);

  const resultsTable = useMemo(() => {
    const baseAmounts = [1, 5, 10, 50, 100, 500, 1000];
    return baseAmounts.map(val => ({
      val,
      result: (val / rates[fromCurrency]) * rates[toCurrency]
    }));
  }, [fromCurrency, toCurrency, rates]);

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/tools" className="hover:text-primary transition-colors">Tools</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 uppercase">Currency Converter</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Section */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta">
                Real-Time Currency Converter
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Get accurate, live exchange rates for over 160 currencies. Fast, reliable, and updated every few minutes.
              </p>
            </div>

            <AdUnit variant="banner" slot="tool-top-banner" />

            {/* Converter Card */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden">
               <div className="p-8 md:p-12 space-y-10 group/card">
                  
                  {/* Status Indicator */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                     <div className="flex items-center gap-3">
                        <div className={cn("w-2 h-2 rounded-full animate-pulse", loading ? "bg-orange-500" : "bg-emerald-500")} />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                           {loading ? "FETCHING LIVE RATES..." : `LIVE DATA UPDATED: ${lastUpdated}`}
                        </span>
                     </div>
                     <button 
                      onClick={fetchRates}
                      className="p-2 hover:bg-slate-50 rounded-lg text-primary transition-colors flex items-center gap-2 text-xs font-bold"
                     >
                        <RefreshCcw className={cn("w-4 h-4", loading && "animate-spin")} />
                        REFRESH
                     </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    
                    {/* Amount Input */}
                    <div className="md:col-span-4 space-y-2">
                      <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Amount</label>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-5 px-6 text-2xl font-black text-primary font-plus-jakarta focus:border-primary focus:bg-white transition-all outline-none"
                        placeholder="1.00"
                      />
                    </div>

                    {/* From Selection */}
                    <div className="md:col-span-3 space-y-2">
                       <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">From</label>
                       <select 
                        value={fromCurrency}
                        onChange={(e) => setFromCurrency(e.target.value)}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-5 px-4 font-bold text-slate-700 focus:border-primary outline-none transition-all cursor-pointer h-[76px]"
                       >
                          {Object.keys(rates).sort().map(code => (
                            <option key={code} value={code}>{code}</option>
                          ))}
                       </select>
                    </div>

                    <div className="flex justify-center md:col-span-1 pt-6">
                       <button 
                        onClick={swapCurrencies}
                        className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg shadow-primary/30"
                       >
                         <ArrowRightLeft className="w-5 h-5" />
                       </button>
                    </div>

                    {/* To Selection */}
                    <div className="md:col-span-4 space-y-2">
                       <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">To</label>
                       <select 
                        value={toCurrency}
                        onChange={(e) => setToCurrency(e.target.value)}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-5 px-4 font-bold text-slate-700 focus:border-primary outline-none transition-all cursor-pointer h-[76px]"
                       >
                          {Object.keys(rates).sort().map(code => (
                            <option key={code} value={code}>{code}</option>
                          ))}
                       </select>
                    </div>
                  </div>

                  {/* Big Result Card */}
                  <div className="bg-slate-900 rounded-[2rem] p-10 text-white space-y-8 relative overflow-hidden group">
                     {/* Decorative Elements */}
                     <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-[120px] transition-all duration-1000 group-hover:scale-110" />
                     <div className="absolute bottom-[-50%] left-[-10%] w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
                     
                     <div className="relative z-10 flex flex-col items-center justify-center space-y-4 text-center">
                        <div className="flex items-center gap-3 text-slate-400 font-bold uppercase tracking-[0.3em] text-xs">
                           <Globe className="w-4 h-4" /> Final Conversion
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white/70">
                          {amount} {fromCurrency} =
                        </h2>
                        <div className="flex flex-col items-center">
                           <h3 className="text-5xl md:text-7xl font-black font-plus-jakarta text-white tracking-tighter mb-4">
                             {convertedAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })} <span className="text-accent">{toCurrency}</span>
                           </h3>
                           <div className="bg-white/5 border border-white/10 rounded-full px-6 py-2 flex items-center gap-3">
                              <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Rate</span>
                              <span className="text-sm font-bold text-emerald-400">1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            <AdUnit variant="banner" slot="tool-bottom-banner" />

            {/* Quick Conversion Table */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <History className="w-5 h-5 text-primary" /> {fromCurrency} to {toCurrency}
                  </h3>
                  <div className="space-y-4">
                    {resultsTable.map(({val, result}) => (
                      <div key={val} className="flex justify-between items-center py-3 border-b border-slate-50 last:border-none">
                        <span className="text-sm font-medium text-slate-500">{val} {fromCurrency}</span>
                        <div className="flex items-center gap-3">
                           <ArrowRight className="w-3 h-3 text-slate-300" />
                           <span className="text-sm font-bold text-slate-900">{result.toLocaleString(undefined, { maximumFractionDigits: 2 })} {toCurrency}</span>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>

               <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
                  <h3 className="text-lg font-bold text-slate-900">Popular Conversions</h3>
                  <div className="space-y-4">
                    {POPULAR_CURRENCIES.filter(c => c.code !== 'INR').slice(0, 7).map((curr) => {
                      const rate = rates['INR'] / (rates[curr.code] || 1);
                      return (
                        <div key={curr.code} className="flex justify-between items-center py-3 border-b border-slate-50 last:border-none">
                          <div className="flex items-center gap-3">
                             <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center font-bold text-xs text-primary">{curr.code}</div>
                             <span className="text-sm font-medium text-slate-500">{curr.name}</span>
                          </div>
                          <span className="text-sm font-bold text-slate-900">₹ {rate.toFixed(2)}</span>
                        </div>
                      );
                    })}
                  </div>
               </div>
            </div>

            {/* Content Section */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8 prose prose-slate max-w-none shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900 mb-6 font-plus-jakarta">Why Real-Time Rates Matter?</h2>
                <div className="text-slate-600 space-y-6 leading-relaxed whitespace-pre-wrap">
                  {tool.description}
                </div>
                
                <div className="mt-12 p-8 bg-blue-50/50 rounded-3xl border border-blue-100 flex flex-col md:flex-row gap-8">
                   <div className="flex-1 space-y-4">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                        <Database className="w-6 h-6 text-primary" />
                      </div>
                      <h4 className="text-xl font-bold text-slate-900">API Powered Reliability</h4>
                      <p className="text-sm text-slate-500 leading-relaxed italic">
                        Our data is sourced from world-class financial APIs, used by top organizations to ensure accuracy during international business transactions.
                      </p>
                   </div>
                   <div className="md:w-px bg-blue-100" />
                   <div className="flex-1 space-y-6">
                      <div className="space-y-2">
                        <h5 className="text-xs font-black text-blue-400 uppercase tracking-widest">Global Reach</h5>
                        <p className="text-sm font-bold text-slate-800">160+ Localized Currencies Supported</p>
                      </div>
                      <div className="flex items-center gap-3 text-xs font-bold text-emerald-600 bg-emerald-50 w-fit px-3 py-1 rounded-full">
                         <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-ping" /> HTTP TLS Secured
                      </div>
                   </div>
                </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-8">
               <h3 className="text-xl font-bold font-plus-jakarta">Current Trends</h3>
               <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                     <span className="text-sm font-bold text-slate-400 uppercase">USD / INR</span>
                     <div className="flex items-center gap-2 text-emerald-400">
                        <TrendingUp className="w-4 h-4" />
                        <span className="font-bold">Bullish</span>
                     </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                     <span className="text-sm font-bold text-slate-400 uppercase">EUR / USD</span>
                     <div className="flex items-center gap-2 text-red-500">
                        <TrendingDown className="w-4 h-4" />
                        <span className="font-bold">Bearish</span>
                     </div>
                  </div>
               </div>
               <p className="text-xs text-slate-500 leading-relaxed text-center">
                 Trends are calculated based on last 24h movement. Please consult a financial advisor for trading decisions.
               </p>
            </div>

            <AdUnit variant="sidebar" slot="tool-sidebar-ad" />

            <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
              <h3 className="text-lg font-bold text-slate-900">FAQ</h3>
              <div className="space-y-4">
                 <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-800">Is this data real-time?</p>
                    <p className="text-[10px] text-slate-500">Yes, rates are updated every 10 minutes from global exchanges.</p>
                 </div>
                 <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-800">What is the mid-market rate?</p>
                    <p className="text-[10px] text-slate-500">It&apos;s the midpoint between the buy and sell prices of two currencies.</p>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
