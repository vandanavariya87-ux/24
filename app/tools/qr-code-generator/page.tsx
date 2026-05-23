'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import QRCode from 'qrcode';
import { 
  QrCode, 
  ChevronRight, 
  Download, 
  Link as LinkIcon, 
  Type, 
  Wifi, 
  UserCircle,
  Copy,
  Check,
  Palette,
  Maximize2,
  Trash2,
  Share2
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

type QRType = 'url' | 'text' | 'wifi' | 'vcard';

export default function QRCodeGeneratorPage() {
  const tool = toolsData.find(t => t.slug === 'qr-code-generator')!;
  
  const [type, setType] = useState<QRType>('url');
  const [input, setInput] = useState('https://omshreesalescorporation.in');
  const [qrUrl, setQrUrl] = useState('');
  const [color, setColor] = useState('#1a56db');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [margin, setMargin] = useState(2);
  const [copied, setCopied] = useState(false);
  
  // WiFi Fields
  const [ssid, setSsid] = useState('');
  const [password, setPassword] = useState('');
  const [encryption, setEncryption] = useState('WPA');

  // vCard Fields
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let finalContent = input;
    
    if (type === 'wifi') {
      finalContent = `WIFI:S:${ssid};T:${encryption};P:${password};;`;
    } else if (type === 'vcard') {
      finalContent = `BEGIN:VCARD\nVERSION:3.0\nN:${name}\nORG:${org}\nTEL:${phone}\nEMAIL:${email}\nEND:VCARD`;
    }

    if (finalContent) {
      QRCode.toDataURL(finalContent, {
        width: 1000,
        margin: margin,
        color: {
          dark: color,
          light: bgColor
        },
        errorCorrectionLevel: 'H'
      }).then(url => {
        setQrUrl(url);
      }).catch(err => {
        console.error(err);
      });
    }
  }, [input, type, ssid, password, encryption, name, org, phone, email, color, bgColor, margin]);

  const downloadQR = () => {
    const link = document.createElement('a');
    link.download = `qrcode-${Date.now()}.png`;
    link.href = qrUrl;
    link.click();
  };

  const copyImage = async () => {
    try {
      const response = await fetch(qrUrl);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy image', err);
    }
  };

  const types = [
    { id: 'url', label: 'URL / Website', icon: LinkIcon },
    { id: 'text', label: 'Plain Text', icon: Type },
    { id: 'wifi', label: 'WiFi Network', icon: Wifi },
    { id: 'vcard', label: 'Contact (vCard)', icon: UserCircle },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/tools" className="hover:text-primary transition-colors">Tools</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 uppercase">QR Code Generator</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Workspace */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta">
                High-Res QR Code Generator
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Create custom QR codes for your business. Support for WiFi, vCard, URLs, and more. 100% private and localized generation.
              </p>
            </div>

            <AdUnit variant="banner" slot="tool-top-banner" />

            {/* Generator Card */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden min-h-[600px] flex flex-col md:flex-row">
               
               {/* Selection & Form */}
               <div className="flex-1 p-8 md:p-12 space-y-10 border-b md:border-b-0 md:border-r border-slate-100">
                  <div className="space-y-6">
                    <label className="text-sm font-bold text-slate-900 uppercase tracking-widest block">Choose QR Type</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {types.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setType(t.id as QRType)}
                          className={cn(
                            "flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all group",
                            type === t.id 
                              ? "bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-105" 
                              : "bg-slate-50 border-transparent text-slate-500 hover:bg-slate-100"
                          )}
                        >
                          <t.icon className={cn("w-6 h-6", type === t.id ? "text-white" : "text-slate-400 group-hover:text-primary transition-colors")} />
                          <span className="text-[10px] font-bold uppercase tracking-widest">{t.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-8">
                     {type === 'url' && (
                       <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Target URL</label>
                          <input 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-slate-900 font-bold focus:border-primary outline-none transition-all"
                            placeholder="https://example.com"
                          />
                       </div>
                     )}

                     {type === 'text' && (
                       <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Message</label>
                          <textarea 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            rows={4}
                            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-slate-900 font-bold focus:border-primary outline-none transition-all resize-none"
                            placeholder="Type your message here..."
                          />
                       </div>
                     )}

                     {type === 'wifi' && (
                       <div className="space-y-6">
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Network Name (SSID)</label>
                            <input 
                              value={ssid}
                              onChange={(e) => setSsid(e.target.value)}
                              className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 font-bold outline-none focus:border-primary"
                              placeholder="My Home WiFi"
                            />
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Password</label>
                              <input 
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 font-bold outline-none focus:border-primary"
                                placeholder="••••••••"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Encryption</label>
                              <select 
                                value={encryption}
                                onChange={(e) => setEncryption(e.target.value)}
                                className="w-full h-[60px] bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 font-bold outline-none focus:border-primary appearance-none"
                              >
                                <option value="WPA">WPA/WPA2</option>
                                <option value="WEP">WEP</option>
                                <option value="nopass">None</option>
                              </select>
                            </div>
                          </div>
                       </div>
                     )}

                     {type === 'vcard' && (
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Full Name</label>
                            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 font-bold outline-none focus:border-primary" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Organization</label>
                            <input value={org} onChange={(e) => setOrg(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 font-bold outline-none focus:border-primary" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Phone</label>
                            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 font-bold outline-none focus:border-primary" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Email</label>
                            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 font-bold outline-none focus:border-primary" />
                          </div>
                       </div>
                     )}
                  </div>

                  <div className="pt-8 border-t border-slate-100 grid grid-cols-2 gap-8">
                     <div className="space-y-3">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                          <Palette className="w-3 h-3" /> Foreground
                        </label>
                        <div className="flex items-center gap-3">
                          <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-10 h-10 rounded-lg p-0 border-none cursor-pointer" />
                          <span className="text-xs font-mono font-bold text-slate-400">{color.toUpperCase()}</span>
                        </div>
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                          <Maximize2 className="w-3 h-3" /> Margin
                        </label>
                        <input type="range" min="0" max="6" value={margin} onChange={(e) => setMargin(Number(e.target.value))} className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary" />
                     </div>
                  </div>
               </div>

               {/* Preview & Download */}
               <div className="w-full md:w-[360px] bg-slate-900 p-10 md:p-12 flex flex-col items-center justify-center space-y-12">
                  <div className="relative group/qr">
                    <div className="absolute inset-x-0 bottom-0 bg-primary/20 blur-[80px] h-1/2 rounded-full -z-10 group-hover/qr:bg-primary/40 transition-all duration-700" />
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-2xl relative">
                       {qrUrl && <img src={qrUrl} alt="QR Code" className="w-48 h-48 sm:w-56 sm:h-56" />}
                    </div>
                  </div>

                  <div className="w-full space-y-4">
                     <button
                        onClick={downloadQR}
                        className="w-full py-5 bg-primary text-white rounded-2xl flex items-center justify-center gap-3 font-bold group hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-95"
                     >
                        <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                        Download High-Res
                     </button>
                     <div className="flex gap-3">
                        <button
                          onClick={copyImage}
                          className="flex-1 py-4 bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 rounded-2xl flex items-center justify-center gap-3 text-xs font-bold transition-all"
                        >
                           {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                           {copied ? 'Copied!' : 'Copy Img'}
                        </button>
                        <button className="flex-1 py-4 bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 rounded-2xl flex items-center justify-center gap-3 text-xs font-bold transition-all">
                           <Share2 className="w-4 h-4" />
                           Share
                        </button>
                     </div>
                  </div>
               </div>
            </div>

            <AdUnit variant="banner" slot="tool-bottom-banner" />

            {/* Content Section */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8">
               <div className="prose prose-slate max-w-none">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6 font-primary">Ultimate Guide to QR Codes</h2>
                  <div className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {tool.description}
                  </div>
               </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
             <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-8">
                <h3 className="text-xl font-bold font-plus-jakarta">Why choose our dynamic generator?</h3>
                <div className="space-y-6">
                   <div className="flex gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                         <Trash2 className="w-5 h-5 text-red-400" />
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed italic">
                         &quot;Unlike others, we don&apos;t watermark your codes or expire them after a week.&quot;
                      </p>
                   </div>
                   <div className="flex gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0 text-emerald-400">
                         <QrCode className="w-5 h-5" />
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed">
                         Encoded using High-Frequency error correction for 100% scan rate even on damaged surfaces.
                      </p>
                   </div>
                </div>
             </div>

             <AdUnit variant="sidebar" slot="tool-sidebar-ad" />

             <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
                <h3 className="text-lg font-bold text-slate-900">Popular Use Cases</h3>
                <div className="space-y-4">
                   {['Restaurant Menus', 'WiFi Password Sharing', 'Instagram/Social Profiles', 'Business Cards', 'Product Labels'].map(item => (
                     <div key={item} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span className="text-sm font-medium text-slate-600">{item}</span>
                     </div>
                   ))}
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
