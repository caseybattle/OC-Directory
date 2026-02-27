import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 flex flex-col transition-colors duration-300">
      <header className="absolute top-0 w-full p-6 flex justify-end">
        <ThemeToggle />
      </header>
      
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 text-center space-y-6 relative overflow-hidden shadow-xl dark:shadow-none transition-colors duration-300">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-emerald-500/20 blur-[50px] rounded-full pointer-events-none" />
          
          <div className="w-16 h-16 bg-emerald-500/10 dark:bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto border border-emerald-500/20 dark:border-emerald-500/30 relative z-10">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
          </div>
          
          <div className="space-y-2 relative z-10">
            <h1 className="text-2xl font-medium tracking-tight">Payment Successful!</h1>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              Thank you for your purchase. Your package has been activated. Our team will review your submission and apply your premium placement shortly.
            </p>
          </div>

          <div className="pt-4 relative z-10">
            <Link 
              href="/"
              className="inline-flex items-center justify-center w-full gap-2 px-4 py-3 bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium rounded-xl dark:hover:bg-white transition-colors shadow-sm"
              suppressHydrationWarning
            >
              Return to Directory <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
