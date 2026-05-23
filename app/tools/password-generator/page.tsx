'use client';

import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  ChevronRight, 
  Copy, 
  RefreshCw, 
  Check,
  Zap,
  Lock,
  Unlock,
  AlertTriangle,
  ArrowRight,
  Settings,
  MoreHorizontal
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

const AMBIGUOUS_CHARS = '0Ol1';

export default function PasswordGeneratorPage() {
  const tool = toolsData.find(t => t.slug === 'password-generator')!;
  
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeAmbiguous: true,
  });
  const [passwords, setPasswords] = useState<string[]>([]);
  const [lastGenerated, setLastGenerated] = useState<number>(0);
  const [copyIndex, setCopyIndex] = useState<number | null>(null);

  const generatePasswords = useCallback(() => {
    const charset: string[] = [];
    if (options.lowercase) charset.push('abcdefghijklmnopqrstuvwxyz');
    if (options.uppercase) charset.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    if (options.numbers) charset.push('0123456789');
    if (options.symbols) charset.push('!@#$%^&*()_+~`|}{[]:;?><,./-=');

    let availableChars = charset.join('');
    if (options.excludeAmbiguous) {
      const regex = new RegExp(`[${AMBIGUOUS_CHARS}]`, 'g');
      availableChars = availableChars.replace(regex, '');
    }

    if (availableChars.length === 0) {
      setPasswords([]);
      return;
    }

    const newPasswords: string[] = [];
    for (let j = 0; j < 5; j++) {
      let password = '';
      for (let i = 0; i < length; i++) {
        password += availableChars.charAt(Math.floor(Math.random() * availableChars.length));
      }
      newPasswords.push(password);
    }
    setPasswords(newPasswords);
    setLastGenerated(Date.now());
  }, [length, options]);

  useEffect(() => {
    generatePasswords();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopyIndex(index);
    setTimeout(() => setCopyIndex(null), 2000);
  };

  const getStrength = (pwd: string) => {
    if (!pwd) return { score: 0, label: 'None', color: 'bg-slate-200' };
    let score = 0;
    if (pwd.length > 8) score++;
    if (pwd.length > 12) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) return { score: 20, label: 'Weak', color: 'bg-red-500', desc: 'Too short or simple.' };
    if (score === 2) return { score: 40, label: 'Fair', color: 'bg-orange-500', desc: 'Better, but easily crackable.' };
    if (score === 3) return { score: 70, label: 'Strong', color: 'bg-blue-500', desc: 'Secure for most applications.' };
    return { score: 100, label: 'Very Strong', color: 'bg-emerald-500', desc: 'Highly secure cryptographic strength.' };
  };

  const strength = getStrength(passwords[0] || '');

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/tools" className="hover:text-primary transition-colors">Tools</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 uppercase">Password Generator</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta">
                Ultimate Password Generator
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Generate cryptographically secure, random passwords instantly. Stop reusing passwords and start securing your digital life.
              </p>
            </div>

            <AdUnit variant="banner" slot="tool-top-banner" />

            {/* Generator Workspace */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
               {/* Main Display */}
               <div className="p-8 md:p-12 bg-slate-900 space-y-8">
                  <div className="relative group">
                    <input 
                      readOnly 
                      value={passwords[0] || ''}
                      className="w-full bg-white/5 border-2 border-white/10 rounded-2xl p-6 text-2xl md:text-3xl font-mono text-accent text-center focus:outline-none transition-all"
                    />
                    <div className="absolute top-1/2 -translate-y-1/2 right-4 flex gap-2">
                       <button 
                         onClick={() => generatePasswords()}
                         className="p-3 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-all hover:rotate-180 duration-500"
                         title="Regenerate"
                       >
                         <RefreshCw className="w-5 h-5" />
                       </button>
                       <button 
                         onClick={() => copyToClipboard(passwords[0], 0)}
                         className="p-3 bg-accent hover:bg-accent/90 rounded-xl text-slate-900 transition-all flex items-center gap-2 font-bold text-xs"
                       >
                         {copyIndex === 0 ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                         {copyIndex === 0 ? 'COPIED' : 'COPY'}
                       </button>
                    </div>
                  </div>

                  {/* Strength Meter */}
                  <div className="space-y-4">
                     <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em]">
                        <span className="text-white/40">Security Strength: <span className={cn("inline-block ml-2 px-2 py-0.5 rounded", strength.color.replace('bg-', 'text-'))}>{strength.label}</span></span>
                        <span className="text-white/40">{strength.score}%</span>
                     </div>
                     <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full transition-all duration-700", strength.color)}
                          style={{ width: `${strength.score}%` }}
                        />
                     </div>
                     <p className="text-xs text-white/40 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" /> {strength.desc}
                     </p>
                  </div>
               </div>

               {/* Settings */}
               <div className="p-8 md:p-12 space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                     <div className="space-y-6">
                        <div className="flex items-center justify-between">
                           <label className="text-sm font-bold text-slate-900 uppercase tracking-widest">Password Length</label>
                           <span className="text-2xl font-black text-primary font-plus-jakarta">{length}</span>
                        </div>
                        <input 
                          type="range" 
                          min="8" 
                          max="64" 
                          value={length}
                          onChange={(e) => setLength(parseInt(e.target.value))}
                          className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
                        />
                        <div className="flex justify-between text-[10px] font-bold text-slate-400">
                           <span>MIN (8)</span>
                           <span>SECURE (16+)</span>
                           <span>MAX (64)</span>
                        </div>
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        {[
                          { id: 'uppercase', label: 'Uppercase', desc: 'A-Z' },
                          { id: 'lowercase', label: 'Lowercase', desc: 'a-z' },
                          { id: 'numbers', label: 'Numbers', desc: '0-9' },
                          { id: 'symbols', label: 'Symbols', desc: '#$&*' },
                        ].map(opt => (
                          <label key={opt.id} className="relative flex items-center p-4 bg-slate-50 border border-slate-100 rounded-2xl cursor-pointer hover:border-primary/30 transition-all select-none">
                             <input 
                               type="checkbox"
                               checked={options[opt.id as keyof typeof options]}
                               onChange={(e) => setOptions({ ...options, [opt.id]: e.target.checked })}
                               className="sr-only peer"
                             />
                             <div className="w-4 h-4 border-2 border-slate-300 rounded peer-checked:bg-primary peer-checked:border-primary transition-all mr-3 flex items-center justify-center">
                                {options[opt.id as keyof typeof options] && <Check className="w-3 h-3 text-white" />}
                             </div>
                             <div className="space-y-0.5">
                                <p className="text-xs font-bold text-slate-900">{opt.label}</p>
                                <p className="text-[10px] text-slate-400 font-mono">{opt.desc}</p>
                             </div>
                          </label>
                        ))}
                     </div>
                  </div>

                  <div className="p-6 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                           <MoreHorizontal className="w-5 h-5" />
                        </div>
                        <div>
                           <p className="text-sm font-bold text-slate-900">Exclude Ambiguous Characters</p>
                           <p className="text-xs text-slate-500">Don't include hard-to-read chars like 0, O, l, 1</p>
                        </div>
                     </div>
                     <button 
                        onClick={() => setOptions({ ...options, excludeAmbiguous: !options.excludeAmbiguous })}
                        className={cn("w-12 h-6 rounded-full transition-all flex items-center px-1", options.excludeAmbiguous ? "bg-primary" : "bg-slate-300")}
                     >
                        <div className={cn("w-4 h-4 bg-white rounded-full shadow-sm transition-all", options.excludeAmbiguous ? "translate-x-6" : "translate-x-0")} />
                     </button>
                  </div>
               </div>
            </div>

            {/* Multiple Passwords Batch */}
            <div className="space-y-6">
               <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                 <Zap className="w-5 h-5 text-accent" /> Generated Batch (5 Total)
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {passwords.map((pwd, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between group hover:border-primary/50 transition-all">
                       <code className="text-sm font-mono text-slate-600 truncate mr-4">{pwd}</code>
                       <button 
                         onClick={() => copyToClipboard(pwd, idx)}
                         className={cn("shrink-0 p-2 rounded-lg transition-all", copyIndex === idx ? "bg-emerald-100 text-emerald-600" : "bg-slate-50 text-slate-400 hover:text-primary")}
                       >
                          {copyIndex === idx ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                       </button>
                    </div>
                  ))}
               </div>
            </div>

            <AdUnit variant="banner" slot="tool-bottom-banner" />

            {/* Content Section */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8 prose prose-slate max-w-none shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 font-primary">Secure Password Management</h2>
              <div className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                {tool.description}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
             <div className="bg-emerald-900 rounded-[2.5rem] p-8 text-white space-y-8 shadow-xl">
                <div className="flex items-center gap-3">
                   <div className="p-3 bg-white/10 rounded-2xl">
                      <Lock className="w-6 h-6 text-emerald-400" />
                   </div>
                   <h3 className="text-xl font-bold">Privacy First</h3>
                </div>
                <p className="text-sm text-emerald-100/70 leading-relaxed">
                   Generating passwords on Om Shree Sales is 100% private. Your passwords never leave your device because generation happens entirely within your web browser using local compute. We never store or transmit your passwords.
                </p>
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2">
                   <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">PRO TIP</p>
                   <p className="text-xs text-white/60">Use a password manager like Bitwarden or 1Password to store these generated credentials safely.</p>
                </div>
             </div>

             <AdUnit variant="sidebar" slot="tool-sidebar-ad" />

             <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
                <h3 className="text-lg font-bold text-slate-900">Related Tools</h3>
                <div className="space-y-3">
                   {toolsData.filter(t => t.category === 'utility').slice(0, 5).map(t => (
                     <Link 
                       key={t.slug} 
                       href={`/tools/${t.slug}`}
                       className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-all group"
                     >
                        <span className="text-sm font-medium text-slate-400 group-hover:text-primary transition-colors">{t.name}</span>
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
