import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Exact Age Calculator - Birth Date Analysis | Om Shree',
  description: 'Calculate your precise age in years, months, and days. Discover fun facts about your birth date and get a countdown to your next birthday.',
  keywords: ['Age Calculator', 'Exact Age', 'Birth Date Calculator', 'Age in Days', 'Chronological Age'],
};

export default function AgeCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
