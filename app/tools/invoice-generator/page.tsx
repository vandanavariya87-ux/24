'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { 
  FileText, 
  ChevronRight, 
  Plus, 
  Trash2, 
  Download, 
  Printer, 
  RefreshCw, 
  CheckCircle2,
  Building,
  User,
  Calendar,
  Receipt,
  Info,
  Save,
  ArrowLeft
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { formatCurrency, formatNumber, cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

interface InvoiceItem {
  id: string;
  name: string;
  hsn: string;
  qty: number;
  unit: string;
  rate: number;
  gstPercent: number;
}

interface SellerDetails {
  name: string;
  gstin: string;
  address: string;
  phone: string;
  email: string;
}

interface BuyerDetails {
  name: string;
  gstin: string;
  address: string;
}

export default function InvoiceGeneratorPage() {
  const tool = toolsData.find(t => t.slug === 'invoice-generator')!;
  
  // Persistence
  const [seller, setSeller] = useState<SellerDetails>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('invoice_seller_details');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Failed to load seller details", e);
        }
      }
    }
    return {
      name: '',
      gstin: '',
      address: '',
      phone: '',
      email: ''
    };
  });

  const saveSeller = () => {
    localStorage.setItem('invoice_seller_details', JSON.stringify(seller));
    alert("Seller details saved for future invoices!");
  };

  const [buyer, setBuyer] = useState<BuyerDetails>({
    name: '',
    gstin: '',
    address: ''
  });

  const [invoiceNo, setInvoiceNo] = useState('');
  const [date, setDate] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('Thank you for your business!');

  useEffect(() => {
    // Generate these only once on client side after mount to avoid hydration mismatch and linter warnings
    const timer = setTimeout(() => {
      setInvoiceNo(`INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(4, '0')}`);
      setDate(new Date().toISOString().split('T')[0]);
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', name: 'Product/Service Name', hsn: '', qty: 1, unit: 'Pcs', rate: 1000, gstPercent: 18 }
  ]);

  const [isInterState, setIsInterState] = useState(false);

  // Calculations
  const totals = useMemo(() => {
    let subtotal = 0;
    let totalGst = 0;
    const gstBreakdown: Record<number, number> = {};

    items.forEach(item => {
      const itemTotal = item.qty * item.rate;
      const itemGst = (itemTotal * item.gstPercent) / 100;
      
      subtotal += itemTotal;
      totalGst += itemGst;
      
      gstBreakdown[item.gstPercent] = (gstBreakdown[item.gstPercent] || 0) + itemGst;
    });

    return {
      subtotal,
      totalGst,
      total: subtotal + totalGst,
      gstBreakdown
    };
  }, [items]);

  const addItem = () => {
    setItems([...items, { 
      id: Math.random().toString(36).substr(2, 9), 
      name: '', 
      hsn: '', 
      qty: 1, 
      unit: 'Pcs', 
      rate: 0, 
      gstPercent: 18 
    }]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(i => i.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const printInvoice = () => {
    window.print();
  };

  const relatedTools = toolsData
    .filter(t => t.category === 'business' || t.category === 'tax')
    .filter(t => t.slug !== 'invoice-generator')
    .slice(0, 3);

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to generate a professional GST invoice",
    "step": [
      { "@type": "HowToStep", "text": "Enter your company details (Seller) and your client's details (Buyer)." },
      { "@type": "HowToStep", "text": "Add line items for each product or service with quantity, rate, and GST percentage." },
      { "@type": "HowToStep", "text": "Review the automatically calculated subtotal and GST breakdown." },
      { "@type": "HowToStep", "text": "Add any notes or payment terms and click 'Print/Save as PDF'." }
    ]
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24 print:bg-white print:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      
      {/* Breadcrumb - Hidden in print */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8 print:hidden">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/tools" className="hover:text-primary transition-colors">Tools</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">Invoice Generator</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 print:p-0 print:m-0 print:max-w-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Editor Column */}
          <div className="lg:col-span-12 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 print:hidden">
              <div className="space-y-2">
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-plus-jakarta flex items-center gap-3">
                  <FileText className="w-8 h-8 text-primary" />
                  Professional Invoice Generator
                </h1>
                <p className="text-slate-500 max-w-2xl">
                  Create beautiful, GST-compliant invoices for your Indian business. No registration required.
                </p>
              </div>
              <div className="flex gap-4 w-full md:w-auto">
                 <button 
                  onClick={printInvoice}
                  className="flex-1 md:flex-none btn-primary py-3 px-6 rounded-xl flex items-center justify-center gap-2"
                 >
                   <Printer className="w-5 h-5" />
                   Print / Export PDF
                 </button>
              </div>
            </div>

            <AdUnit variant="banner" slot="tool-top-banner" className="print:hidden" />

            {/* Invoice Sheet */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden print:shadow-none print:border-none print:rounded-none">
              <div className="p-8 md:p-12 space-y-12">
                
                {/* Header: Seller & Logo */}
                <div className="flex flex-col md:flex-row justify-between gap-12">
                  <div className="space-y-6 flex-1">
                    <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs print:hidden">
                      <Building className="w-4 h-4" /> Seller Details
                    </div>
                    <div className="space-y-4 max-w-md">
                      <input 
                        placeholder="Company Name"
                        value={seller.name}
                        onChange={(e) => setSeller({...seller, name: e.target.value})}
                        className="text-2xl font-black w-full border-none p-0 focus:ring-0 placeholder:text-slate-200 uppercase print:text-3xl print:mb-2"
                      />
                      <div className="space-y-2 text-sm text-slate-500">
                        <textarea 
                          placeholder="Company Address"
                          value={seller.address}
                          onChange={(e) => setSeller({...seller, address: e.target.value})}
                          className="w-full border-none p-0 focus:ring-0 resize-none placeholder:text-slate-200 h-20"
                        />
                        <div className="grid grid-cols-2 gap-4">
                          <input 
                            placeholder="GSTIN"
                            value={seller.gstin}
                            onChange={(e) => setSeller({...seller, gstin: e.target.value})}
                            className="w-full border-none p-0 focus:ring-0 font-bold placeholder:text-slate-200"
                          />
                          <input 
                            placeholder="Phone Number"
                            value={seller.phone}
                            onChange={(e) => setSeller({...seller, phone: e.target.value})}
                            className="w-full border-none p-0 focus:ring-0 placeholder:text-slate-200"
                          />
                        </div>
                        <input 
                          placeholder="Email Address"
                          value={seller.email}
                          onChange={(e) => setSeller({...seller, email: e.target.value})}
                          className="w-full border-none p-0 focus:ring-0 placeholder:text-slate-200"
                        />
                      </div>
                      <button 
                        onClick={saveSeller}
                        className="flex items-center gap-2 text-[10px] font-bold text-slate-400 hover:text-primary transition-colors print:hidden"
                      >
                        <Save className="w-3 h-3" /> SAVE AS DEFAULT
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-6 text-right">
                    <h2 className="text-5xl font-black text-slate-100 uppercase tracking-tighter print:text-slate-300">INVOICE</h2>
                    <div className="space-y-3">
                      <div className="flex items-center justify-end gap-3">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Invoice No</span>
                        <input 
                          value={invoiceNo}
                          onChange={(e) => setInvoiceNo(e.target.value)}
                          className="w-32 text-right border-none p-0 focus:ring-0 font-bold text-slate-700"
                        />
                      </div>
                      <div className="flex items-center justify-end gap-3">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date</span>
                        <input 
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-32 text-right border-none p-0 focus:ring-0 font-bold text-slate-700"
                        />
                      </div>
                      <div className="flex items-center justify-end gap-3">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Due Date</span>
                        <input 
                          type="date"
                          value={dueDate}
                          onChange={(e) => setDueDate(e.target.value)}
                          className="w-32 text-right border-none p-0 focus:ring-0 font-bold text-slate-700"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-slate-100 print:bg-slate-200" />

                {/* Buyer & Transaction Details */}
                <div className="flex flex-col md:flex-row justify-between gap-12">
                   <div className="space-y-6 flex-1">
                      <div className="flex items-center gap-2 text-slate-400 font-bold uppercase tracking-widest text-xs">
                        <User className="w-4 h-4" /> Billed To
                      </div>
                      <div className="space-y-4 max-w-md">
                        <input 
                          placeholder="Client/Company Name"
                          value={buyer.name}
                          onChange={(e) => setBuyer({...buyer, name: e.target.value})}
                          className="text-lg font-bold w-full border-none p-0 focus:ring-0 placeholder:text-slate-200"
                        />
                        <textarea 
                          placeholder="Client Address"
                          value={buyer.address}
                          onChange={(e) => setBuyer({...buyer, address: e.target.value})}
                          className="w-full border-none p-0 focus:ring-0 resize-none placeholder:text-slate-200 h-20 text-sm text-slate-500"
                        />
                        <input 
                          placeholder="Client GSTIN (Optional)"
                          value={buyer.gstin}
                          onChange={(e) => setBuyer({...buyer, gstin: e.target.value})}
                          className="w-full border-none p-0 focus:ring-0 font-bold placeholder:text-slate-200 text-sm"
                        />
                      </div>
                   </div>

                   <div className="flex flex-col items-end gap-4 print:hidden">
                      <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl">
                        <input 
                          type="checkbox" 
                          id="interstate-inv"
                          checked={isInterState}
                          onChange={(e) => setIsInterState(e.target.checked)}
                          className="w-4 h-4 text-primary rounded"
                        />
                        <label htmlFor="interstate-inv" className="text-[10px] font-bold text-slate-700 uppercase tracking-widest cursor-pointer">Inter-state (IGST)</label>
                      </div>
                   </div>
                </div>

                {/* Line Items Table */}
                <div className="space-y-4">
                  <div className="overflow-x-auto rounded-2xl border border-slate-100 print:border-none print:overflow-visible">
                    <table className="w-full text-left min-w-[800px] print:min-w-0">
                      <thead className="bg-slate-900 border-b border-slate-800 print:bg-slate-100 print:border-slate-300">
                        <tr>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest print:text-slate-600">Product / Service Description</th>
                          <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center print:text-slate-600">HSN</th>
                          <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center print:text-slate-600">Qty</th>
                          <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center print:text-slate-600">Rate</th>
                          <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center print:text-slate-600">GST %</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right print:text-slate-600">Amount</th>
                          <th className="px-4 py-4 print:hidden"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 print:divide-slate-200">
                        {items.map((item) => (
                          <tr key={item.id} className="group hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-4">
                              <input 
                                value={item.name}
                                placeholder="Item Name"
                                onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                                className="w-full border-none p-0 focus:ring-0 font-medium text-slate-700 bg-transparent placeholder:text-slate-200"
                              />
                            </td>
                            <td className="px-4 py-4 w-20">
                              <input 
                                value={item.hsn}
                                placeholder="HSN"
                                onChange={(e) => updateItem(item.id, 'hsn', e.target.value)}
                                className="w-full border-none p-0 focus:ring-0 text-center text-slate-500 bg-transparent text-sm placeholder:text-slate-200"
                              />
                            </td>
                            <td className="px-4 py-4 w-16">
                              <input 
                                type="number"
                                value={item.qty}
                                onChange={(e) => updateItem(item.id, 'qty', Number(e.target.value))}
                                className="w-full border-none p-0 focus:ring-0 text-center text-slate-700 bg-transparent font-bold"
                              />
                            </td>
                            <td className="px-4 py-4 w-24">
                              <input 
                                type="number"
                                value={item.rate}
                                onChange={(e) => updateItem(item.id, 'rate', Number(e.target.value))}
                                className="w-full border-none p-0 focus:ring-0 text-center text-slate-700 bg-transparent font-bold"
                              />
                            </td>
                            <td className="px-4 py-4 w-20">
                              <select 
                                value={item.gstPercent}
                                onChange={(e) => updateItem(item.id, 'gstPercent', Number(e.target.value))}
                                className="w-full border-none p-0 focus:ring-0 text-center text-slate-500 bg-transparent text-sm cursor-pointer"
                              >
                                <option value={0}>0%</option>
                                <option value={5}>5%</option>
                                <option value={12}>12%</option>
                                <option value={18}>18%</option>
                                <option value={28}>28%</option>
                              </select>
                            </td>
                            <td className="px-6 py-4 text-right font-bold text-slate-700">
                              {formatCurrency(item.qty * item.rate)}
                            </td>
                            <td className="px-4 py-4 text-center print:hidden">
                              <button 
                                onClick={() => removeItem(item.id)}
                                className="text-slate-200 hover:text-red-500 transition-colors p-1"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <button 
                    onClick={addItem}
                    className="flex items-center gap-2 text-xs font-bold text-primary hover:bg-primary/5 px-4 py-2 rounded-lg transition-all print:hidden"
                  >
                    <Plus className="w-4 h-4" /> ADD LINE ITEM
                  </button>
                </div>

                {/* Footer: Summary & Totals */}
                <div className="flex flex-col md:flex-row justify-between gap-12 mt-12">
                   <div className="flex-1 space-y-8">
                     <div className="space-y-4">
                        <div className="flex items-center gap-2 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                           Terms & Conditions
                        </div>
                        <textarea 
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className="w-full border-none p-0 focus:ring-0 resize-none text-xs text-slate-500 h-24 bg-slate-50/50 p-4 rounded-xl print:bg-white print:p-0 print:h-auto"
                        />
                     </div>
                     <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs p-4 bg-emerald-50 rounded-xl w-fit print:border print:border-emerald-100">
                        <CheckCircle2 className="w-4 h-4" /> Professional Invoice Ready
                     </div>
                   </div>

                   <div className="w-full md:w-80 space-y-6">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center text-sm">
                           <span className="text-slate-500 font-medium">Subtotal:</span>
                           <span className="text-slate-900 font-bold">{formatCurrency(totals.subtotal)}</span>
                        </div>
                        <div className="space-y-3">
                           {Object.entries(totals.gstBreakdown).map(([rate, amount]) => (
                             <div key={rate} className="space-y-1">
                                {!isInterState ? (
                                  <>
                                    <div className="flex justify-between items-center text-xs">
                                      <span className="text-slate-400">CGST ({Number(rate)/2}%):</span>
                                      <span className="text-slate-600 font-medium">{formatCurrency(amount / 2)}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-xs">
                                      <span className="text-slate-400">SGST ({Number(rate)/2}%):</span>
                                      <span className="text-slate-600 font-medium">{formatCurrency(amount / 2)}</span>
                                    </div>
                                  </>
                                ) : (
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="text-slate-400">IGST ({rate}%):</span>
                                    <span className="text-slate-600 font-medium">{formatCurrency(amount)}</span>
                                  </div>
                                )}
                             </div>
                           ))}
                        </div>
                        <div className="h-px bg-slate-100 print:bg-slate-200" />
                        <div className="flex justify-between items-center">
                           <span className="text-lg font-black text-slate-900 uppercase">Grand Total:</span>
                           <span className="text-3xl font-black text-primary font-plus-jakarta">{formatCurrency(totals.total)}</span>
                        </div>
                      </div>
                   </div>
                </div>

                {/* Footer Note Area */}
                <div className="text-center pt-24 space-y-4">
                   <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.4em]">This is a computer generated document</p>
                   {seller.name && <p className="text-sm font-bold text-slate-900 uppercase">FOR {seller.name}</p>}
                   <div className="pt-12 text-[8px] text-slate-400">
                      Generated via Om Shree Sales Corporation Business Tools Library
                   </div>
                </div>
              </div>
            </div>

            <div className="print:hidden space-y-12">
              <AdUnit variant="banner" slot="tool-bottom-banner" />

              <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8">
                <div className="prose prose-slate max-w-none">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">About Invoice Generator</h2>
                  <div className="whitespace-pre-wrap text-slate-600 leading-relaxed">
                    {tool.description}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-100">
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold flex items-center gap-2">
                      <Info className="w-5 h-5 text-primary" />
                      Key Benefits
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-500">
                      <li>• Professional A4 layout optimized for printing.</li>
                      <li>• GST-compliant fields including HSN and rate split.</li>
                      <li>• Remembers your seller details (Local persistence).</li>
                      <li>• Completely free with no watermarks.</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Privacy Notice</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      We do not store your invoice data on our servers. All information entered stays in your browser and is only shared when you print or save the PDF.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
