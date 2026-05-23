import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Markup & Margin Calculator - Professional Pricing Tool | Om Shree',
  description: 'Balance your pricing strategies with our markup and margin calculator. Ensure profitable pricing for your wholesale and retail business.',
  keywords: ['Markup Calculator', 'Margin Calculator', 'Profit Margin Tool', 'Wholesale Pricing', 'Retail Pricing'],
};

export default function MarkupCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
