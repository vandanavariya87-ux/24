import { Metadata } from 'next';
import { Suspense } from 'react';
import ToolsList from './ToolsList';

export const metadata: Metadata = {
  title: 'Free Online Business Tools & Calculators | Om Shree Tools',
  description: 'Access 20+ free business tools including GST calculator, EMI planner, invoice generator, and AI-powered business name generator. Simplified productivity for Indian MSMEs.',
};

export default function ToolsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    }>
      <ToolsList />
    </Suspense>
  );
}
