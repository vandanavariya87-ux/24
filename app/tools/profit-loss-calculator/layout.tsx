import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Profit Loss Calculator - Unit Economics Planner | Om Shree',
  description: 'Understand your net margins and business profitability. Analyze costs, revenue, and taxes to see your actual bottom line.',
  keywords: ['Profit Loss Calculator', 'Net Profit Margin', 'Business Profitability', 'Unit Economics', 'Cost Analysis'],
};

export default function ProfitLossCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
