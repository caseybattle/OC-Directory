'use client';

import { useState } from 'react';
import { Check, ArrowLeft, Zap, Shield, Rocket } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function PricingPage() {
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async (tier: string, priceId: string) => {
    if (priceId === 'free') {
      alert("Redirecting to free submission form...");
      return;
    }

    setLoading(tier);
    setError(null);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier, priceId }),
      });
      const data = await res.json();
      
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || 'Something went wrong during checkout.');
      }
    } catch (err) {
      setError('Failed to initiate checkout. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  const packages = [
    {
      id: 'free',
      name: 'Basic Listing',
      price: '$0',
      description: 'Get your tool listed in the directory for free.',
      icon: <Shield className="w-5 h-5 text-zinc-500 dark:text-zinc-400" />,
      features: [
        'Standard directory listing',
        'Searchable by tags',
        'Standard review (7-14 days)',
        'No-follow backlink',
      ],
      buttonText: 'Submit for Free',
      popular: false,
    },
    {
      id: 'pro',
      name: 'Pro Placement',
      price: '$49',
      description: 'Maximize visibility with a featured placement.',
      icon: <Rocket className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      features: [
        'Everything in Basic',
        'Featured on homepage (7 days)',
        'Expedited review (24 hours)',
        'Do-follow backlink for SEO',
        'Highlighted "Pro" badge',
      ],
      buttonText: 'Buy Pro Placement',
      popular: true,
    },
    {
      id: 'sponsor',
      name: 'Sponsor',
      price: '$199',
      description: 'Dominate the directory and newsletter.',
      icon: <Zap className="w-5 h-5 text-amber-500 dark:text-amber-400" />,
      features: [
        'Everything in Pro',
        'Top banner ad placement (30 days)',
        'Featured in weekly newsletter (15k+ subs)',
        'Permanent Pro listing status',
        'Dedicated social media shoutout',
      ],
      buttonText: 'Become a Sponsor',
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans selection:bg-emerald-500/30 flex flex-col transition-colors duration-300">
      <header className="border-b border-zinc-200 dark:border-zinc-800/50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors text-sm font-mono" suppressHydrationWarning>
            <ArrowLeft className="w-4 h-4" /> Back to Directory
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight">
            Amplify Your Reach
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg">
            Choose a package to list your Open Claw agent, workflow, or tool. Reach over 15,000+ AI engineers and builders.
          </p>
        </div>

        {error && (
          <div className="max-w-2xl mx-auto mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-600 dark:text-red-400 text-sm font-mono text-center">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className={`relative flex flex-col p-8 rounded-3xl border transition-colors duration-300 ${
                pkg.popular 
                  ? 'border-emerald-500/50 bg-emerald-50 dark:bg-emerald-500/5 shadow-[0_0_30px_rgba(16,185,129,0.1)]' 
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/20'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-emerald-500 text-white dark:text-zinc-950 text-[10px] font-mono uppercase tracking-widest font-bold rounded-full shadow-sm">
                  Most Popular
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg ${pkg.popular ? 'bg-emerald-500/20' : 'bg-zinc-100 dark:bg-zinc-800'}`}>
                  {pkg.icon}
                </div>
                <h3 className="text-xl font-medium">{pkg.name}</h3>
              </div>
              
              <div className="mb-2">
                <span className="text-4xl font-medium tracking-tight">{pkg.price}</span>
                {pkg.price !== '$0' && <span className="text-zinc-500 font-mono text-sm">/one-time</span>}
              </div>
              
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-8 h-10">
                {pkg.description}
              </p>

              <button
                onClick={() => handleCheckout(pkg.name, pkg.id)}
                disabled={loading !== null}
                className={`w-full py-3 px-4 rounded-xl font-medium text-sm transition-all mb-8 flex items-center justify-center gap-2 ${
                  pkg.popular
                    ? 'bg-emerald-500 text-white dark:text-zinc-950 hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                    : 'bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white shadow-sm'
                } ${loading === pkg.name ? 'opacity-70 cursor-not-allowed' : ''}`}
                suppressHydrationWarning
              >
                {loading === pkg.name ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : (
                  pkg.buttonText
                )}
              </button>

              <div className="space-y-4 mt-auto">
                <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Includes:</p>
                {pkg.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.popular ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-500'}`} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
