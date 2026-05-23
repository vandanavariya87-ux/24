'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Calendar, 
  ChevronRight, 
  Clock, 
  CheckCircle2, 
  Baby, 
  Cake, 
  Sparkles,
  ArrowRight,
  Info,
  History,
  Star,
  TrendingUp
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { formatNumber, cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

export default function AgeCalculatorPage() {
  const tool = toolsData.find(t => t.slug === 'age-calculator')!;
  
  const [dob, setDob] = useState<string>('1995-01-01');
  const [targetDate, setTargetDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const results = useMemo(() => {
    if (!dob) return null;
    
    const birth = new Date(dob);
    const target = new Date(targetDate);
    
    if (birth > target) return { error: "Date of birth cannot be in the future of the target date." };

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }
    
    if (months < 0) {
      years--;
      months += 12;
    }

    // Total counts
    const totalDays = Math.floor((target.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = (years * 12) + months;
    const totalHours = totalDays * 24;

    // Next Birthday
    let nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday < target) {
      nextBday.setFullYear(target.getFullYear() + 1);
    }
    const diffTime = nextBday.getTime() - target.getTime();
    const daysUntilNext = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const monthsUntilNext = Math.floor(daysUntilNext / 30.4375);
    const remDaysUntilNext = Math.floor(daysUntilNext % 30.4375);

    // Day of week
    const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(birth);
    
    // Zodiac
    const getZodiac = (date: Date) => {
      const month = date.getMonth() + 1;
      const day = date.getDate();
      if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return "Aries";
      if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return "Taurus";
      if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return "Gemini";
      if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return "Cancer";
      if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "Leo";
      if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return "Virgo";
      if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return "Libra";
      if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return "Scorpio";
      if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return "Sagittarius";
      if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return "Capricorn";
      if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return "Aquarius";
      return "Pisces";
    };

    return {
      years, months, days,
      totalDays, totalWeeks, totalMonths, totalHours,
      daysUntilNext, monthsUntilNext, remDaysUntilNext,
      weekday,
      zodiac: getZodiac(birth)
    };
  }, [dob, targetDate]);

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/tools" className="hover:text-primary transition-colors">Tools</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 uppercase">Age Calculator</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Workspace */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta">
                Exact Age Calculator
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Calculate your precise age in years, months, and days. Discover fun facts about your birth date and countdown to your next birthday.
              </p>
            </div>

            <AdUnit variant="banner" slot="tool-top-banner" />

            {/* Calculator Card */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden min-h-[500px] flex flex-col md:flex-row">
               
               {/* Inputs Form */}
               <div className="flex-1 p-8 md:p-12 space-y-10 border-b md:border-b-0 md:border-r border-slate-100">
                  <div className="space-y-8">
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1 flex items-center gap-2">
                           <Baby className="w-4 h-4 text-primary" /> Date of Birth
                        </label>
                        <input
                          type="date"
                          value={dob}
                          onChange={(e) => setDob(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-5 px-6 text-xl font-bold text-slate-900 focus:border-primary focus:bg-white transition-all outline-none"
                        />
                     </div>

                     <div className="space-y-2 text-slate-400">
                        <div className="h-px bg-slate-100 w-full" />
                        <span className="text-[10px] uppercase font-black tracking-[0.3em] bg-white px-2 -mt-2 inline-block mx-auto">Calculating for</span>
                     </div>

                     <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1 flex items-center gap-2">
                           <Calendar className="w-4 h-4 text-orange-500" /> Age at the Date of
                        </label>
                        <input
                          type="date"
                          value={targetDate}
                          onChange={(e) => setTargetDate(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-5 px-6 text-xl font-bold text-slate-900 focus:border-primary focus:bg-white transition-all outline-none"
                        />
                     </div>
                  </div>

                  <div className="pt-10 space-y-6">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Why check exact age?</h3>
                    <ul className="space-y-3">
                       <li className="flex items-start gap-3 text-sm text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5" />
                          <span>Government job eligibility & exam compliance.</span>
                       </li>
                       <li className="flex items-start gap-3 text-sm text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5" />
                          <span>Insurance premium calculations and term planning.</span>
                       </li>
                    </ul>
                  </div>
               </div>

               {/* Results Column */}
               <div className="w-full md:w-[400px] bg-slate-900 p-10 md:p-12 flex flex-col justify-center space-y-12 text-white">
                  {results && !('error' in results) ? (
                    <>
                      <div className="space-y-8 relative">
                        <div className="absolute -top-12 -left-12 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
                        <div className="space-y-1 relative z-10">
                           <p className="text-white/50 font-bold uppercase tracking-widest text-[10px]">Your Age</p>
                           <div className="flex items-baseline gap-2">
                              <span className="text-7xl font-black font-plus-jakarta text-accent">{results.years}</span>
                              <span className="text-xl font-bold text-white/70 uppercase">Years</span>
                           </div>
                           <p className="text-xl font-bold text-white/50 tracking-tight">
                             {results.months} Months <span className="mx-2">•</span> {results.days} Days
                           </p>
                        </div>

                        <div className="h-px bg-white/10 w-full" />

                        <div className="grid grid-cols-2 gap-6">
                           <div className="space-y-1">
                              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest flex items-center gap-2">
                                <Star className="w-3 h-3 text-accent" /> Zodiac
                              </p>
                              <p className="text-lg font-bold">{results.zodiac}</p>
                           </div>
                           <div className="space-y-1">
                              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest flex items-center gap-2">
                                <History className="w-3 h-3 text-primary" /> Born on
                              </p>
                              <p className="text-lg font-bold">{results.weekday}</p>
                           </div>
                        </div>
                      </div>

                      <div className="bg-white/5 rounded-[2rem] p-8 border border-white/10 space-y-6">
                         <div className="flex items-center justify-between">
                            <div className="space-y-1">
                               <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Next Birthday</p>
                               <div className="flex items-baseline gap-1">
                                  <span className="text-2xl font-black text-emerald-400">{results.monthsUntilNext}</span>
                                  <span className="text-[10px] font-bold text-white/40 uppercase">m</span>
                                  <span className="text-2xl font-black text-emerald-400 ml-2">{results.remDaysUntilNext}</span>
                                  <span className="text-[10px] font-bold text-white/40 uppercase">d</span>
                               </div>
                            </div>
                            <Cake className="w-10 h-10 text-white/10 rotate-12" />
                         </div>
                         <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-emerald-500 transition-all duration-1000" 
                              style={{ width: `${((365 - results.daysUntilNext) / 365) * 100}%` }}
                            />
                         </div>
                         <p className="text-[10px] text-white/40 text-center font-bold uppercase tracking-widest">
                           {results.daysUntilNext} days to go!
                         </p>
                      </div>
                    </>
                  ) : (
                    <div className="text-center space-y-4">
                       <Sparkles className="w-12 h-12 text-accent mx-auto mb-6 opacity-20" />
                       <p className="text-slate-500 font-medium">{'error' in (results || {}) ? (results as any).error : "Select a valid birth date to see results"}</p>
                    </div>
                  )}
               </div>
            </div>

            <AdUnit variant="banner" slot="tool-bottom-banner" />

            {/* Total Counts Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {[
                 { label: 'Total Months', value: results?.totalMonths, icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
                 { label: 'Total Weeks', value: results?.totalWeeks, icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                 { label: 'Total Days', value: results?.totalDays, icon: Calendar, color: 'text-orange-500', bg: 'bg-orange-50' },
                 { label: 'Total Hours', value: results?.totalHours, icon: Info, color: 'text-purple-500', bg: 'bg-purple-50' },
               ].map((stat, idx) => (
                 <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 hover:shadow-lg transition-shadow">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", stat.bg)}>
                       <stat.icon className={cn("w-5 h-5", stat.color)} />
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                       <p className="text-xl font-black text-slate-900">{formatNumber(stat.value || 0)}</p>
                    </div>
                 </div>
               ))}
            </div>

            {/* Content Section */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8 shadow-sm">
                <div className="prose prose-slate max-w-none">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6 font-primary">Everything About Your Age</h2>
                  <div className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {tool.description}
                  </div>
                </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
             <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <Baby className="w-24 h-24" />
                </div>
                <h3 className="text-xl font-bold font-plus-jakarta relative z-10">Historical Fun Fact</h3>
                <div className="space-y-4 relative z-10">
                   <p className="text-sm text-slate-400 leading-relaxed italic">
                     &quot;Did you know? In ancient India, age was often calculated based on lunar cycles, which is 11 days shorter than the solar year.&quot;
                   </p>
                </div>
             </div>

             <AdUnit variant="sidebar" slot="tool-sidebar-ad" />

             <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
                <h3 className="text-lg font-bold text-slate-900">Utility Tools</h3>
                <div className="space-y-4">
                   {toolsData.filter(t => t.category === 'business' && t.slug !== 'age-calculator').slice(0, 5).map(t => (
                     <Link 
                       key={t.slug} 
                       href={`/tools/${t.slug}`}
                       className="flex items-center justify-between group py-2"
                     >
                        <span className="text-sm font-medium text-slate-500 group-hover:text-primary transition-colors">{t.name}</span>
                        <ArrowRight className="w-4 h-4 text-slate-200 group-hover:text-primary transition-all group-hover:translate-x-1" />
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
