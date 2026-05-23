import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://omshree.corp"
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 2,
        "name": item.name,
        "item": `https://omshree.corp${item.href}`
      }))
    ]
  };

  return (
    <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 py-6" aria-label="Breadcrumb">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
        <Home className="w-3 h-3" />
        Home
      </Link>
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
          <Link 
            href={item.href} 
            className={`hover:text-primary transition-colors ${idx === items.length - 1 ? 'text-slate-600' : ''}`}
            aria-current={idx === items.length - 1 ? 'page' : undefined}
          >
            {item.name}
          </Link>
        </div>
      ))}
    </nav>
  );
}
