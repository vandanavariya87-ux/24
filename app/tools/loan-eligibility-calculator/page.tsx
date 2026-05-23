'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Briefcase, 
  ChevronRight, 
  Info, 
  ArrowRight,
  TrendingUp,
  UserCheck,
  Percent,
  Wallet,
  Building2,
  AlertCircle
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { formatCurrency, formatNumber, cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

export default function LoanEligibilityCalculatorPage() {
  const tool = toolsData.find(t => t.slug === 'loan-eligibility-calculator')!;
  
  const [monthlyIncome, setMonthlyIncome] = useState<string>('75000');
  const [monthlyEmi, setMonthlyEmi] = useState<string>('5000');
  const [interestRate, setInterestRate] = useState<string>('9.5');
  const [tenureYears, setTenureYears] = useState<string>('20');
  const [foirLimit, setFoirLimit] = useState<string>('50'); // Default 50% FOIR

  const numIncome = parseFloat(monthlyIncome) || 0;
  const numExistingEmi = parseFloat(monthlyEmi) || 0;
  const numRate = parseFloat(interestRate) || 0;
  const numTenure = parseFloat(tenureYears) || 0;
  const numFoir = parseFloat(foirLimit) || 0;

  const results = useMemo(() => {
    // FOIR = Fixed Obligation to Income Ratio
    // Bank typically allows (Monthly Income * FOIR%) as total EMI capacity
    const totalEmiCapacity = (numIncome * numFoir) / 100;
    const availableEmiForNewLoan = Math.max(0, totalEmiCapacity - numExistingEmi);
    
    // Reverse EMI calculation to find Principal (Loan Amount)
    // EMI = [P * r * (1 + r)^n] / [(1 + r)^n - 1]
    // P = EMI * [(1 + r)^n - 1] / [r * (1 + r)^n]
    
    const monthlyRate = numRate / (12 * 100);
    const numMonths = numTenure * 12;
    
    let eligibleAmount = 0;
    if (monthlyRate > 0) {
      const powerFactor = Math.pow(1 + monthlyRate, numMonths);
      eligibleAmount = availableEmiForNewLoan * (powerFactor - 1) / (monthlyRate * powerFactor);
    } else if (numMonths > 0) {
      eligibleAmount = availableEmiForNewLoan * numMonths;
    }

    return {
      totalEmiCapacity,
      availableEmi: availableEmiForNewLoan,
      eligibleLoanAmount: eligibleAmount,
      foirUsed: (numIncome > 0) ? ((numExistingEmi / numIncome) * 100) : 0
    };
  }, [numIncome, numExistingEmi, numRate, numTenure, numFoir]);

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/tools" className="hover:text-primary transition-colors">Tools</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 uppercase">Loan Eligibility Calculator</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Tool Section */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta">
                Loan Eligibility Calculator
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Find out how much loan amount you can borrow based on your monthly income and current financial obligations.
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
                      <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1 flex items-center gap-2">
                        <Wallet className="w-4 h-4 text-primary" /> Monthly Net Income (₹)
                      </label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                          <span className="text-xl font-bold">₹</span>
                        </div>
                        <input
                          type="number"
                          value={monthlyIncome}
                          onChange={(e) => setMonthlyIncome(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-5 pl-12 pr-6 text-xl font-bold text-slate-900 focus:border-primary focus:bg-white transition-all outline-none"
                          placeholder="75,000"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-orange-500" /> Existing EMI Obligations (₹)
                      </label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                          <span className="text-xl font-bold">₹</span>
                        </div>
                        <input
                          type="number"
                          value={monthlyEmi}
                          onChange={(e) => setMonthlyEmi(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-5 pl-12 pr-6 text-xl font-bold text-slate-900 focus:border-primary focus:bg-white transition-all outline-none"
                          placeholder="5,000"
                        />
                      </div>
                      <p className="text-[10px] text-slate-400 font-medium">Includes Personal loans, Car loans, Credit card EMIs etc.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Int. Rate (%)</label>
                        <input
                          type="number"
                          value={interestRate}
                          onChange={(e) => setInterestRate(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-lg font-bold text-slate-900 focus:border-primary outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Tenure (Years)</label>
                        <input
                          type="number"
                          value={tenureYears}
                          onChange={(e) => setTenureYears(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-lg font-bold text-slate-900 focus:border-primary outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between items-center px-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bank FOIR Limit (%)</label>
                        <span className="text-sm font-bold text-primary">{numFoir}%</span>
                      </div>
                      <input 
                        type="range"
                        min="30"
                        max="70"
                        step="5"
                        value={foirLimit}
                        onChange={(e) => setFoirLimit(e.target.value)}
                        className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
                      />
                      <div className="flex justify-between text-[8px] font-black text-slate-300 uppercase tracking-widest">
                         <span>30% (Conservative)</span>
                         <span>50% (Standard)</span>
                         <span>70% (Aggressive)</span>
                      </div>
                    </div>
                  </div>

                  {/* Results Display */}
                  <div className="flex flex-col gap-6">
                    <div className="bg-primary rounded-[2rem] p-10 text-white space-y-6 shadow-xl shadow-primary/20 relative overflow-hidden group">
                      <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700" />
                      <div className="relative z-10 space-y-2">
                        <p className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Your Eligible Loan Amount</p>
                        <h2 className="text-4xl md:text-5xl font-black font-plus-jakarta text-accent">
                          {formatCurrency(Math.floor(results.eligibleLoanAmount))}
                        </h2>
                        <div className="h-1 w-20 bg-accent rounded-full mt-4" />
                      </div>

                      <div className="relative z-10 pt-6 border-t border-white/10 space-y-4">
                        <div className="flex justify-between items-center">
                           <span className="text-xs font-bold text-white/50 uppercase tracking-widest">Monthly EMI Capacity</span>
                           <span className="text-lg font-bold">{formatCurrency(results.availableEmi)}</span>
                        </div>
                         <div className="flex justify-between items-center">
                           <span className="text-xs font-bold text-white/50 uppercase tracking-widest">Estimated Tenure</span>
                           <span className="text-lg font-bold">{numTenure} Years</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-900 rounded-[2rem] p-8 text-white space-y-6">
                       <div className="flex items-start gap-4">
                          <div className={cn(
                            "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                            results.foirUsed > numFoir ? "bg-red-500/20 text-red-500" : "bg-emerald-500/20 text-emerald-500"
                          )}>
                             <UserCheck className="w-6 h-6" />
                          </div>
                          <div className="space-y-1">
                             <p className="text-xs font-bold text-white/50 uppercase tracking-widest">Eligibility Health</p>
                             <h4 className="text-lg font-bold">
                               {results.foirUsed > numFoir ? "Highly Leveraged" : results.foirUsed > 30 ? "Good Potential" : "Strong Eligibility"}
                             </h4>
                             <p className="text-[10px] text-white/30 leading-relaxed">
                               Current EMI Consumption: {results.foirUsed.toFixed(1)}% of your income.
                             </p>
                          </div>
                       </div>
                    </div>

                    {results.availableEmi <= 0 && (
                      <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex items-start gap-4">
                        <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-red-900 tracking-tight">Eligibility Alert</p>
                          <p className="text-xs text-red-600/70 leading-relaxed">
                            Your existing EMIs already consume more than your chosen FOIR limit. You may need to pay off existing debts or increase income to qualify for a new loan.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <AdUnit variant="banner" slot="tool-bottom-banner" />

            {/* Content Section */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8 text-slate-600 leading-relaxed whitespace-pre-wrap prose prose-slate max-w-none">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 font-plus-jakarta">How Banks Calculate Your Loan Eligibility</h2>
              {tool.description}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-8">
              <h3 className="text-lg font-bold text-slate-900 font-plus-jakarta">Eligibility Factors</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-slate-800">Employer Category</p>
                    <p className="text-xs text-slate-500">MNC & Govt employees often get higher loan limits.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0">
                    <Percent className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-slate-800">Credit Score</p>
                    <p className="text-xs text-slate-500">750+ CIBIL score can reduce interest rates significantly.</p>
                  </div>
                </div>
              </div>
            </div>

            <AdUnit variant="sidebar" slot="tool-sidebar-ad" />

            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-6">
              <h3 className="text-lg font-bold">Related Finance Tools</h3>
              <div className="space-y-3">
                {toolsData.filter(t => t.category === 'finance' && t.slug !== 'loan-eligibility-calculator').slice(0, 5).map(t => (
                  <Link 
                    key={t.slug} 
                    href={`/tools/${t.slug}`}
                    className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-all group"
                  >
                    <span className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors">{t.name}</span>
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-accent transition-all group-hover:translate-x-1" />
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
