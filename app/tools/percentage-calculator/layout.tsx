import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Percentage Calculator - Faster Math for Business | Om Shree',
  description: 'Calculate percentage increases, decreases, and common percentage problems instantly. Essential math utility for business growth analysis.',
  keywords: ['Percentage Calculator', 'Math Tool', 'Percentage Change', 'Business Math Calculator'],
};

export default function PercentageCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
