import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ROI Calculator - Return on Investment Tracker | Om Shree',
  description: 'Calculate the return on your business investments accurately. Measure campaign success and financial efficiency with our free ROI tool.',
  keywords: ['ROI Calculator', 'Return on Investment', 'Financial Efficiency', 'Marketing ROI', 'Investment Tracker'],
};

export default function RoiCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
