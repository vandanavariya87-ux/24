import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sales Tax Calculator - Global Commerce Tool | Om Shree',
  description: 'Calculate international sales tax and VAT for your export business. Accurate tax computation for global transactions and invoices.',
  keywords: ['Sales Tax Calculator', 'VAT Calculator', 'Export Tax', 'Global Commerce Tools'],
};

export default function SalesTaxCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
