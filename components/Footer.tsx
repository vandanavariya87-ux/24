import Link from 'next/link';
import { 
  Building2, 
  Mail, 
  MapPin, 
  Phone, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Facebook,
  ShieldCheck, 
  BadgeCheck, 
  ArrowUpRight,
  Calculator,
  Zap,
  Code,
  FileText
} from 'lucide-react';

const footerLinks = {
  about: [
    { name: 'Our Story', href: '/about' },
    { name: 'Mission & Vision', href: '/about' },
    { name: 'Contact Us', href: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
    { name: 'Legal Disclaimer', href: '/disclaimer' },
  ],
  popularTools: [
    { name: 'GST Calculator', href: '/tools/gst-calculator', icon: Calculator },
    { name: 'AI Email Subject', href: '/tools/ai-email-subject', icon: Zap },
    { name: 'Word Counter', href: '/tools/word-counter', icon: FileText },
    { name: 'QR Code Generator', href: '/tools/qr-code-generator', icon: Code },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Brand Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 pb-20 border-b border-slate-100">
          <div className="md:col-span-5 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tight uppercase italic leading-none">
                Om Shree Sales <br/> <span className="text-primary tracking-widest text-sm">Corporation</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
              Empowering Indian businesses with precision-engineered digital tools. From simple calculators to advanced AI utilities, we simplify your daily operations.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all"><Facebook className="w-5 h-5" /></Link>
              <Link href="#" className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all"><Twitter className="w-5 h-5" /></Link>
              <Link href="#" className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all"><Linkedin className="w-5 h-5" /></Link>
              <Link href="#" className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all"><Instagram className="w-5 h-5" /></Link>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="space-y-6">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] italic">Company</h4>
              <ul className="space-y-4">
                {footerLinks.about.map(link => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-slate-500 hover:text-primary transition-colors flex items-center gap-1 group">
                      {link.name} <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-y-1 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] italic">Legal</h4>
              <ul className="space-y-4">
                {footerLinks.legal.map(link => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-slate-500 hover:text-primary transition-colors">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 lg:col-span-1 space-y-6">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] italic">Popular Tools</h4>
              <ul className="space-y-4">
                {footerLinks.popularTools.map(tool => (
                  <li key={tool.name}>
                    <Link href={tool.href} className="flex items-center gap-3 text-sm text-slate-500 hover:text-primary transition-colors group">
                      <tool.icon className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors" />
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-2 text-center md:text-left">
            <p className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">
              &copy; 2025 Om Shree Sales Corporation. All Rights Reserved.
            </p>
            <p className="text-[10px] text-slate-400 font-medium">
              GSTIN: 27AABCO1234F1Z | Surat, Gujarat, India
            </p>
          </div>

          <div className="flex gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">SSL Encrypted</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
