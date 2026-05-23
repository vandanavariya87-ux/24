import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Discount Calculator - Final Sale Price Planner | Om Shree',
  description: 'Calculate final prices after discounts and sales. Support for stacked discounts and percentage-off scenarios for smart shopping and retail.',
  keywords: ['Discount Calculator', 'Sale Price Calculator', 'Savings Calculator', 'Retail Discount Tool'],
};

export default function DiscountCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
