import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Loan Eligibility Calculator - Bank Loan Checker | Om Shree',
  description: 'Check your business and personal loan eligibility based on Indian banking standards. Understand your FOIR and borrowing capacity instantly.',
  keywords: ['Loan Eligibility', 'Bank Loan Check', 'FOIR Calculator', 'Business Loan Eligibility', 'MSME Loan Check'],
};

export default function LoanEligibilityCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
