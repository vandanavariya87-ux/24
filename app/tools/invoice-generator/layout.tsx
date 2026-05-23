import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Invoice Generator - Professional PDF Invoices Online | Om Shree',
  description: 'Create and download professional PDF invoices in seconds. Custom branding, tax calculations, and multi-currency support for your business.',
  keywords: ['Invoice Generator', 'Free Invoice Maker', 'PDF Invoice', 'Business Billing', 'GST Invoice Generator', 'Professional Invoicing'],
};

export default function InvoiceGeneratorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
