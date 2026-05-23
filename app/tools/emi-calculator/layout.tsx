import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'EMI Calculator - Business & Home Loan Repayment Planner | Om Shree',
  description: 'Plan your business and home loans with our detailed EMI calculator. Get instant breakdown of principal and interest components with a full repayment schedule.',
  keywords: ['EMI Calculator', 'Loan Calculator India', 'Business Loan EMI', 'Home Loan EMI', 'Repayment Schedule', 'Loan Planner'],
};

export default function EmiCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
