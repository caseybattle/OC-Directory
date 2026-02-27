interface AdPlaceholderProps {
  type: 'banner' | 'sidebar' | 'inline';
  label?: string;
}

export function AdPlaceholder({ type, label = 'Advertisement' }: AdPlaceholderProps) {
  const baseClasses = "relative flex flex-col items-center justify-center border border-dashed border-zinc-300 dark:border-zinc-700/50 bg-zinc-100/50 dark:bg-zinc-900/10 rounded-2xl overflow-hidden group transition-colors duration-300";
  
  const typeClasses = {
    banner: "w-full h-32 md:h-40",
    sidebar: "w-full aspect-square",
    inline: "w-full h-48",
  };

  return (
    <div className={`${baseClasses} ${typeClasses[type]}`}>
      {/* SVG pattern that works for both light and dark mode by using current text color with low opacity */}
      <div className="absolute inset-0 opacity-10 dark:opacity-50" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1' fill='%2371717a'/%3E%3C/svg%3E")` }} />
      
      <div className="relative z-10 flex flex-col items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
        <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
          {label}
        </span>
        <div className="px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900 text-xs text-zinc-500 dark:text-zinc-400 font-medium shadow-sm transition-colors duration-300">
          {type === 'banner' ? '728x90 / 970x250' : type === 'sidebar' ? '300x250 / 300x600' : 'Native Ad Slot'}
        </div>
      </div>
    </div>
  );
}
