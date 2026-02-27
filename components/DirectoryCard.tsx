'use client';

import { ArrowUpRight, ChevronUp, Share2 } from 'lucide-react';
import { motion } from 'motion/react';

export interface DirectoryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  price: string;
  url: string;
  isSponsored: boolean;
  icon: React.ReactNode;
  upvotes: number;
}

export function DirectoryCard({ item, index = 0 }: { item: DirectoryItem, index?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4, ease: "easeOut" }}
      className="group relative flex flex-col p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/20 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-all hover:shadow-2xl hover:shadow-emerald-500/5"
    >
      {/* Sponsored Badge */}
      {item.isSponsored && (
        <div className="absolute top-0 right-6 -translate-y-1/2 px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[10px] font-mono uppercase tracking-widest rounded-sm border border-zinc-200 dark:border-zinc-700 shadow-sm dark:shadow-lg">
          Sponsored
        </div>
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          {/* Upvote Column */}
          <div className="flex flex-col items-center justify-center gap-1">
            <button className="text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-500/10 p-1 rounded-md transition-colors" suppressHydrationWarning>
              <ChevronUp className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono font-medium text-zinc-600 dark:text-zinc-400">{item.upvotes}</span>
          </div>
          
          <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/50 group-hover:border-zinc-300 dark:group-hover:border-zinc-600 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors shadow-inner">
            {item.icon}
          </div>
          <div>
            <h3 className="font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors text-lg">
              {item.title}
            </h3>
            <p className="text-xs font-mono text-zinc-500 mt-0.5">{item.category}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <button 
            className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label={`Share ${item.title}`}
            suppressHydrationWarning
          >
            <Share2 className="w-4 h-4" />
          </button>
          <a 
            href={item.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label={`Visit ${item.title}`}
            suppressHydrationWarning
          >
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>
      </div>

      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6 flex-1 ml-12">
        {item.description}
      </p>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-200 dark:border-zinc-800/50 ml-12">
        <div className="flex flex-wrap gap-2">
          {item.tags.slice(0, 3).map(tag => (
            <span key={tag} className="px-2 py-1 bg-zinc-50 dark:bg-zinc-950 rounded-md text-[11px] font-mono text-zinc-500 border border-zinc-200 dark:border-zinc-800/50 hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors cursor-pointer">
              {tag}
            </span>
          ))}
        </div>
        <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400/80 bg-emerald-500/10 px-2 py-1 rounded-md">
          {item.price}
        </span>
      </div>
    </motion.div>
  );
}
