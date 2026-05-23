import Link from 'next/link';
import { toolsData, Tool } from '@/lib/tools-data';
import { 
  ArrowRight, 
  Calculator, 
  Receipt, 
  FileText, 
  LayoutDashboard, 
  User, 
  Search, 
  Image as ImageIcon, 
  Lock, 
  FileJson, 
  Zap,
  HelpCircle
} from 'lucide-react';

interface RelatedToolsProps {
  currentToolSlug: string;
  category: string;
}

const IconMap: Record<string, any> = {
  Calculator,
  Receipt,
  FileText,
  LayoutDashboard,
  User,
  Search,
  Image: ImageIcon,
  Lock,
  FileJson,
  Zap
};

export default function RelatedTools({ currentToolSlug, category }: RelatedToolsProps) {
  const related = toolsData
    .filter(t => t.category === category && t.slug !== currentToolSlug)
    .slice(0, 3);

  if (related.length === 0) {
    // If no related in same category, just show 3 random tools
    related.push(...toolsData.filter(t => t.slug !== currentToolSlug).slice(0, 3));
  }

  return (
    <div className="space-y-8">
      <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight italic">
        You Might Also <span className="text-primary">Need.</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {related.map(tool => {
          const Icon = IconMap[tool.iconName] || HelpCircle;
          return (
            <Link 
              key={tool.slug} 
              href={`/tools/${tool.slug}`}
              className="group bg-white p-6 rounded-3xl border border-slate-200 hover:border-primary transition-all hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-colors mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">{tool.name}</h4>
              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                {tool.shortDescription}
              </p>
              <div className="flex items-center text-[10px] font-black text-primary uppercase tracking-widest gap-2">
                Launch Tool <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
