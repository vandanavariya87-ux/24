import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Calculator, 
  Sparkles, 
  Search, 
  Zap, 
  ChevronRight,
  TrendingUp,
  ShieldCheck,
  Users,
  ArrowRight,
  FileText,
  PenTool,
  Settings,
  Receipt,
  QrCode,
  LayoutGrid,
  BarChart2,
  Clock,
  CheckCircle2,
  Mail,
  PieChart,
  Percent
} from 'lucide-react';
import { cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

export const metadata: Metadata = {
  title: 'Free Business Tools for Smart Professionals | Om Shree Sales Corporation',
  description: 'Calculate GST, generate invoices, compute EMI, and 17 more free business tools — all in one place. Smart tools for a smarter enterprise by Om Shree Sales Corp.',
};

const categories = [
  {
    title: 'Finance Calculators',
    count: '7 tools',
    icon: PieChart,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    borderColor: 'border-blue-100',
    href: '/tools?category=finance'
  },
  {
    title: 'Business Tools',
    count: '6 tools',
    icon: BarChart2,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    borderColor: 'border-amber-100',
    href: '/tools?category=business'
  },
  {
    title: 'Writing Tools',
    count: '3 tools',
    icon: PenTool,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    borderColor: 'border-emerald-100',
    href: '/tools?category=writing'
  },
  {
    title: 'AI-Powered',
    count: '2 tools',
    icon: Sparkles,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    borderColor: 'border-purple-100',
    href: '/tools?category=ai'
  },
  {
    title: 'Utility Tools',
    count: '2 tools',
    icon: Settings,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    borderColor: 'border-orange-100',
    href: '/tools?category=utility'
  },
  {
    title: 'Tax & GST',
    count: '3 tools',
    icon: Receipt,
    color: 'text-red-600',
    bg: 'bg-red-50',
    borderColor: 'border-red-100',
    href: '/tools?category=tax'
  }
];

const popularTools = [
  { name: 'GST Calculator', slug: 'gst-calculator', icon: Receipt, desc: 'Quick GST calculation for HSN/SAC codes.' },
  { name: 'EMI Calculator', slug: 'emi-calculator', icon: Calculator, desc: 'Plan your business and home loans easily.' },
  { name: 'Invoice Generator', slug: 'invoice-generator', icon: FileText, desc: 'Professional PDF invoices in seconds.' },
  { name: 'ROI Calculator', slug: 'roi-calculator', icon: TrendingUp, desc: 'Calculate return on any business investment.' },
  { name: 'Discount Calculator', slug: 'discount-calculator', icon: Percent, desc: 'Find final price after multiple discounts.' },
  { name: 'QR Code Generator', slug: 'qr-code-generator', icon: QrCode, desc: 'Create custom QR codes for UPI/Payments.' },
  { name: 'Business Name Gen', slug: 'business-name-generator', icon: Sparkles, desc: 'AI-powered branding for your new startup.' },
  { name: 'Word Counter', slug: 'word-counter', icon: PenTool, desc: 'Check text length for SEO and marketing.' },
];

const stats = [
  { label: 'Free Tools', value: '20+' },
  { label: 'Calculations Done', value: '50K+' },
  { label: 'Free Forever', value: '100%' },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      {/* Section 1: Hero */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32 bg-gradient-to-br from-white via-blue-50/30 to-blue-100/20 border-b border-slate-200">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/pattern/1920/1080')] opacity-[0.03] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8">
            <Zap className="w-3 h-3" />
            <span>Powering Indian Enterprises</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-[#1e293b] leading-tight mb-6 font-plus-jakarta max-w-4xl mx-auto">
            Free Business Tools for <span className="text-primary italic">Smart Professionals</span>
          </h1>
          
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Calculate GST, generate invoices, compute EMI, and 17 more free business tools — all in one place. No signup required.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
            <Link href="/tools" className="btn-primary py-4 px-10 text-lg shadow-xl shadow-primary/20 whitespace-nowrap">
              Explore All Tools <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto py-10 border-t border-slate-200/60">
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="text-4xl font-extrabold text-primary font-plus-jakarta">{stat.value}</p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-none">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Tool Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl">Browse by Categories</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link 
              key={cat.title} 
              href={cat.href}
              className={cn(
                "group p-8 bg-white rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
                cat.borderColor
              )}
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 shadow-sm", cat.bg)}>
                <cat.icon className={cn("w-7 h-7", cat.color)} />
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-xl mb-1 group-hover:text-primary transition-colors">{cat.title}</h3>
                  <p className="text-slate-400 text-sm font-medium">{cat.count}</p>
                </div>
                <div className="p-2 rounded-full bg-slate-50 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                  <ArrowRight className="w-4 h-4 text-primary" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Ad Unit: Top Banner */}
      <div className="max-w-7xl mx-auto px-4 mb-24 w-full">
        <AdUnit variant="banner" slot="homepage-middle-banner" className="opacity-90" />
      </div>

      {/* Section 3: Popular Tools */}
      <section className="bg-slate-100/50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
            <h2 className="text-3xl">Most Popular Tools</h2>
            <Link href="/tools" className="text-primary font-bold inline-flex items-center hover:underline">
              View all 20+ tools <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularTools.map((tool) => (
              <Link 
                key={tool.slug} 
                href={`/tools/${tool.slug}`}
                className="tool-card group block h-full flex flex-col"
              >
                <div className="bg-slate-50 w-10 h-10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <tool.icon className="w-5 h-5 text-slate-400 group-hover:text-primary transition-colors" />
                </div>
                <h4 className="font-bold mb-2 text-slate-800">{tool.name}</h4>
                <p className="text-xs text-slate-500 mb-6 flex-grow">{tool.desc}</p>
                <span className="text-xs font-extrabold text-slate-400 group-hover:text-primary inline-flex items-center transition-colors">
                  USE TOOL <ArrowRight className="ml-1 w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">How It Works</h2>
          <p className="text-slate-500">Simple 3-step process to get your results instantly.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connector lines (desktop) */}
          <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-px bg-slate-200 -translate-y-12 -z-10" />
          
          {[
            { step: '01', title: 'Choose Tool', desc: 'Browse our extensive library of business utilities.', icon: LayoutGrid },
            { step: '02', title: 'Enter Values', desc: 'Fill in your data into our intuitive input fields.', icon: FileText },
            { step: '03', title: 'Get Instant Results', desc: 'Receive accurate reports and exports immediately.', icon: CheckCircle2 }
          ].map((item) => (
            <div key={item.step} className="text-center space-y-4">
              <div className="relative inline-block">
                <div className="w-20 h-20 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center shadow-sm mx-auto group hover:border-primary transition-colors">
                  <item.icon className="w-8 h-8 text-slate-300 group-hover:text-primary transition-all group-hover:scale-110" />
                </div>
                <span className="absolute -top-1 -right-1 bg-accent text-white font-bold text-[10px] w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                  {item.step}
                </span>
              </div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-slate-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 6: Trust Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-white rounded-[2.5rem] p-12 border border-slate-100 shadow-xl shadow-slate-200/60 text-center space-y-12 hover:shadow-2xl transition-all duration-700">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl text-slate-900 leading-tight">
              Why Thousands Trust <span className="text-primary italic">Om Shree Tools</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Our tools are built for speed, accuracy, and ease of use, making them indispensable for modern Indian entrepreneurs.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: '100% Free', desc: 'No hidden costs, no premium tiers.', icon: ShieldCheck, color: 'text-emerald-500' },
              { title: 'No Registration', desc: 'Use any tool instantly without login.', icon: Users, color: 'text-blue-500' },
              { title: 'Mobile Friendly', desc: 'Works perfectly on all devices.', icon: Zap, color: 'text-amber-500' },
              { title: 'Instant Results', desc: 'Zero wait time, local processing.', icon: Clock, color: 'text-purple-500' }
            ].map((feature) => (
              <div key={feature.title} className="space-y-4 group">
                <div className={cn("w-12 h-12 rounded-full mx-auto flex items-center justify-center bg-slate-50 group-hover:scale-110 transition-transform", feature.color)}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-800">{feature.title}</h4>
                <p className="text-xs text-slate-400 font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="pt-8 border-t border-slate-100">
             <AdUnit variant="banner" slot="trust-section-banner" className="mx-auto" />
          </div>
        </div>
      </section>

      {/* Section 7: Newsletter CTA */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center space-y-8">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <Mail className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl font-extrabold text-white">Get weekly business tips</h2>
          <p className="text-white/80 text-lg">Join 5,000+ subscribers who get our curated list of business growth tools and tips every Monday.</p>
          
          <form 
            action="mailto:updates@omshreesalescorporation.in" 
            method="post" 
            encType="text/plain"
            className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
          >
            <input 
              type="email" 
              placeholder="Enter your professional email" 
              className="flex-grow px-6 py-4 rounded-full border-none shadow-lg outline-none focus:ring-4 focus:ring-white/20 text-slate-900 bg-white"
              required
            />
            <button 
              type="submit" 
              className="bg-accent text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-amber-600 transition-colors whitespace-nowrap"
            >
              Subscribe Now
            </button>
          </form>
          <p className="text-[10px] text-white/50 uppercase tracking-widest font-bold">Safe for Inbox. No Spam. Ever.</p>
        </div>
      </section>
    </div>
  );
}
