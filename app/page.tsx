import { Search, Filter, ArrowUpRight, Zap, Terminal, Box, Cpu, ChevronRight, Globe, FileJson, Network, Code2, MessageSquare, ShoppingCart, Database, Lock, Brain, Workflow } from 'lucide-react';
import Link from 'next/link';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { DirectoryCard, DirectoryItem } from '@/components/DirectoryCard';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Page() {
  const faqs = [
    { q: "What is Open Claw?", a: "Open Claw is an open-source architecture for building, deploying, and scaling autonomous AI agents. This directory indexes the best tools in the ecosystem." },
    { q: "How do I submit my tool?", a: "Click the 'Submit Your Tool' button. Basic listings are free, with premium sponsored placements available for maximum visibility." },
    { q: "Are these tools production-ready?", a: "We categorize tools by their maturity. Look for the 'Enterprise' tag for production-ready solutions and 'Open Source' for community projects." }
  ];

  const categories = [
    { name: 'All', active: true },
    { name: 'Open Claw', active: false },
    { name: 'Autonomous Agents', active: false },
    { name: 'Data Pipelines', active: false },
    { name: 'RAG Systems', active: false },
    { name: 'Browser Automation', active: false },
  ];

  const items: DirectoryItem[] = [
    {
      id: '1',
      title: 'ClawScraper Pro',
      description: 'Advanced web scraping agent utilizing Open Claw architecture for dynamic DOM parsing.',
      category: 'Open Claw',
      tags: ['Scraping', 'Python', 'Headless'],
      price: 'Freemium',
      url: '#',
      isSponsored: true,
      upvotes: 842,
      icon: <Terminal className="w-5 h-5" />,
    },
    {
      id: '2',
      title: 'AutoGPT Workflow Builder',
      description: 'Visual node-based editor for chaining LLM prompts and agentic actions.',
      category: 'Autonomous Agents',
      tags: ['No-Code', 'GPT-4', 'Chains'],
      price: '$29/mo',
      url: '#',
      isSponsored: false,
      upvotes: 651,
      icon: <Cpu className="w-5 h-5" />,
    },
    {
      id: '3',
      title: 'DataClaw Sync',
      description: 'Real-time database synchronization tool powered by AI schema matching.',
      category: 'Data Pipelines',
      tags: ['PostgreSQL', 'ETL', 'AI'],
      price: 'Open Source',
      url: '#',
      isSponsored: false,
      upvotes: 439,
      icon: <Box className="w-5 h-5" />,
    },
    {
      id: '4',
      title: 'Agentic RAG Engine',
      description: 'Enterprise-grade retrieval-augmented generation system with self-correction.',
      category: 'RAG Systems',
      tags: ['Vector DB', 'Enterprise', 'LLM'],
      price: 'Contact Sales',
      url: '#',
      isSponsored: true,
      upvotes: 392,
      icon: <Zap className="w-5 h-5" />,
    },
    {
      id: '5',
      title: 'ClawOS Core',
      description: 'The foundational operating system layer for running multi-agent simulations.',
      category: 'Open Claw',
      tags: ['Rust', 'Core', 'OS'],
      price: 'Free',
      url: '#',
      isSponsored: false,
      upvotes: 891,
      icon: <Terminal className="w-5 h-5" />,
    },
    {
      id: '6',
      title: 'Workflow Automator X',
      description: 'Connect 500+ apps with AI-driven logic branching and error handling.',
      category: 'Autonomous Agents',
      tags: ['Integration', 'API', 'SaaS'],
      price: '$15/mo',
      url: '#',
      isSponsored: false,
      upvotes: 215,
      icon: <Workflow className="w-5 h-5" />,
    },
    {
      id: '7',
      title: 'Browser Use Agent',
      description: 'Navigate websites, fill forms, and extract data using natural language commands.',
      category: 'Browser Automation',
      tags: ['Playwright', 'Vision', 'Agent'],
      price: 'Open Source',
      url: '#',
      isSponsored: false,
      upvotes: 1204,
      icon: <Globe className="w-5 h-5" />,
    },
    {
      id: '8',
      title: 'Unstructured Data Extractor',
      description: 'Convert PDFs, images, and messy text into clean, structured JSON automatically.',
      category: 'Data Pipelines',
      tags: ['OCR', 'JSON', 'Parsing'],
      price: '$49/mo',
      url: '#',
      isSponsored: false,
      upvotes: 532,
      icon: <FileJson className="w-5 h-5" />,
    },
    {
      id: '9',
      title: 'GraphRAG Knowledge Builder',
      description: 'Build massive knowledge graphs from text documents for superior RAG retrieval.',
      category: 'RAG Systems',
      tags: ['Neo4j', 'Graphs', 'Context'],
      price: 'Freemium',
      url: '#',
      isSponsored: true,
      upvotes: 788,
      icon: <Network className="w-5 h-5" />,
    },
    {
      id: '10',
      title: 'AutoCoder Swarm',
      description: 'A swarm of specialized agents that write, review, and test code autonomously.',
      category: 'Autonomous Agents',
      tags: ['Coding', 'Swarm', 'CI/CD'],
      price: '$99/mo',
      url: '#',
      isSponsored: false,
      upvotes: 1543,
      icon: <Code2 className="w-5 h-5" />,
    },
    {
      id: '11',
      title: 'Social Media Growth Agent',
      description: 'Analyzes trends, generates viral content, and schedules posts across platforms.',
      category: 'Autonomous Agents',
      tags: ['Marketing', 'Twitter', 'Content'],
      price: '$19/mo',
      url: '#',
      isSponsored: false,
      upvotes: 890,
      icon: <MessageSquare className="w-5 h-5" />,
    },
    {
      id: '12',
      title: 'Competitor Price Monitor',
      description: 'Tracks competitor e-commerce pricing daily and alerts you to market changes.',
      category: 'Browser Automation',
      tags: ['E-commerce', 'Tracking', 'Alerts'],
      price: '$79/mo',
      url: '#',
      isSponsored: false,
      upvotes: 341,
      icon: <ShoppingCart className="w-5 h-5" />,
    },
    {
      id: '13',
      title: 'Text-to-SQL Agent',
      description: 'Translate natural language questions into complex, optimized SQL queries.',
      category: 'Data Pipelines',
      tags: ['SQL', 'Analytics', 'Database'],
      price: 'Free',
      url: '#',
      isSponsored: false,
      upvotes: 677,
      icon: <Database className="w-5 h-5" />,
    },
    {
      id: '14',
      title: 'Local Private RAG',
      description: 'Run a fully offline, private RAG system on your local machine using Ollama.',
      category: 'RAG Systems',
      tags: ['Privacy', 'Local', 'Ollama'],
      price: 'Open Source',
      url: '#',
      isSponsored: false,
      upvotes: 2105,
      icon: <Lock className="w-5 h-5" />,
    },
    {
      id: '15',
      title: 'Claw Memory Module',
      description: 'Long-term, persistent memory storage for Open Claw agents with semantic search.',
      category: 'Open Claw',
      tags: ['Memory', 'Storage', 'Core'],
      price: 'Free',
      url: '#',
      isSponsored: false,
      upvotes: 944,
      icon: <Brain className="w-5 h-5" />,
    },
    {
      id: '16',
      title: 'Multi-Agent Orchestrator',
      description: 'Visual dashboard to monitor, debug, and orchestrate swarms of Open Claw agents.',
      category: 'Open Claw',
      tags: ['Dashboard', 'DevTools', 'UI'],
      price: '$39/mo',
      url: '#',
      isSponsored: true,
      upvotes: 1120,
      icon: <Workflow className="w-5 h-5" />,
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Open Claw & AI Agent Directory',
      url: 'https://openclaw-directory.com',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://openclaw-directory.com/search?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: item.title,
          applicationCategory: 'DeveloperApplication',
          offers: {
            '@type': 'Offer',
            price: item.price === 'Free' || item.price === 'Open Source' ? '0' : item.price.replace(/[^0-9.]/g, ''),
            priceCurrency: 'USD'
          }
        }
      }))
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(faq => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a
        }
      }))
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-zinc-200 dark:border-zinc-800/50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-sm flex items-center justify-center text-white dark:text-zinc-950 font-mono font-bold text-lg shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                OC
              </div>
              <span className="font-mono font-semibold tracking-tight text-lg">DIRECTORY</span>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-mono text-zinc-500 dark:text-zinc-400">
              <Link href="/pricing" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors" suppressHydrationWarning>Submit Tool</Link>
              <Link href="/pricing" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors" suppressHydrationWarning>Submit an Affiliate</Link>
              <Link href="/pricing" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors" suppressHydrationWarning>Advertise</Link>
              <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors" suppressHydrationWarning>About</Link>
            </nav>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <button className="px-4 py-2 bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium rounded-md dark:hover:bg-white transition-colors shadow-sm" suppressHydrationWarning>
                Subscribe
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">
          
          {/* Main Content Area */}
          <div className="space-y-12 overflow-hidden">
            
            {/* Hero Section */}
            <section className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Over 500+ Agents Indexed
              </div>
              <h1 className="text-5xl md:text-7xl font-medium tracking-tighter leading-[0.9]">
                The #1 Directory for <br />
                <span className="text-zinc-400 dark:text-zinc-500">Machine Agency.</span>
              </h1>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                Discover, compare, and deploy the most powerful Open Claw tools and autonomous workflows. Join 15,000+ engineers building the future.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Search Bar */}
                <div className="relative flex-1 max-w-xl">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-zinc-400 dark:text-zinc-500" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-11 pr-4 py-4 bg-zinc-100/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all font-mono text-sm shadow-inner"
                    placeholder="Search agents, workflows, or tags..."
                    suppressHydrationWarning
                  />
                  <div className="absolute inset-y-0 right-2 flex items-center">
                    <button className="p-2 bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 rounded-lg text-zinc-600 dark:text-zinc-300 transition-colors shadow-sm" suppressHydrationWarning>
                      <Filter className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <Link href="/pricing" className="px-8 py-4 bg-emerald-500 text-white dark:text-zinc-950 font-medium rounded-xl hover:bg-emerald-400 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] whitespace-nowrap inline-flex items-center justify-center" suppressHydrationWarning>
                  Submit Your Tool
                </Link>
              </div>
            </section>

            {/* Social Proof / Tech Stack Marquee */}
            <section className="w-full overflow-hidden py-8 border-y border-zinc-200 dark:border-zinc-800/50 bg-zinc-100/50 dark:bg-zinc-900/20 my-12 relative transition-colors duration-300">
              <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-zinc-50 dark:from-zinc-950 to-transparent z-10 transition-colors duration-300" />
              <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-zinc-50 dark:from-zinc-950 to-transparent z-10 transition-colors duration-300" />
              <div className="flex w-[200%] animate-marquee">
                <div className="flex w-1/2 justify-around items-center text-zinc-400 dark:text-zinc-500 font-mono text-sm tracking-widest opacity-50">
                  <span>INTEGRATES WITH:</span>
                  <span>OPENAI</span>
                  <span>•</span>
                  <span>ANTHROPIC</span>
                  <span>•</span>
                  <span>LANGCHAIN</span>
                  <span>•</span>
                  <span>LLAMAINDEX</span>
                  <span>•</span>
                  <span>PINECONE</span>
                  <span>•</span>
                  <span>SUPABASE</span>
                </div>
                <div className="flex w-1/2 justify-around items-center text-zinc-400 dark:text-zinc-500 font-mono text-sm tracking-widest opacity-50">
                  <span>INTEGRATES WITH:</span>
                  <span>OPENAI</span>
                  <span>•</span>
                  <span>ANTHROPIC</span>
                  <span>•</span>
                  <span>LANGCHAIN</span>
                  <span>•</span>
                  <span>LLAMAINDEX</span>
                  <span>•</span>
                  <span>PINECONE</span>
                  <span>•</span>
                  <span>SUPABASE</span>
                </div>
              </div>
            </section>

            {/* Top Banner Ad Placeholder */}
            <AdPlaceholder type="banner" label="Premium Sponsor" />

            {/* Categories */}
            <section>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-colors ${
                      cat.active
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]'
                        : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                    suppressHydrationWarning
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </section>

            {/* Directory Grid */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-medium tracking-tight">Trending Workflows</h2>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest hidden sm:inline-block">Showing {items.length} results</span>
                  <Link href="#" className="text-xs font-mono text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 uppercase tracking-widest flex items-center gap-1 transition-colors" suppressHydrationWarning>
                    View All <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((item, index) => (
                  <DirectoryCard key={item.id} item={item} index={index} />
                ))}
              </div>
            </section>

            {/* FAQ Section */}
            <section className="pt-12 border-t border-zinc-200 dark:border-zinc-800/50 transition-colors duration-300">
              <h2 className="text-2xl font-medium tracking-tight mb-8">Frequently Asked Questions</h2>
              <div className="grid gap-6">
                {faqs.map((faq, i) => (
                  <div key={i} className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/20 hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition-colors">
                    <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2">{faq.q}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Sidebar Ad Placeholder */}
            <AdPlaceholder type="sidebar" label="Advertisement" />
            
            {/* Featured Affiliate Link Widget */}
            <div className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/5 relative overflow-hidden group shadow-[0_0_30px_rgba(16,185,129,0.05)] transition-colors duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono uppercase tracking-widest font-semibold">
                  <Zap className="w-3 h-3" />
                  Featured Partner
                </div>
                <h3 className="text-xl font-medium text-zinc-900 dark:text-zinc-50">Scale your Agents with ClawCloud</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Get $100 in free credits to deploy your Open Claw workflows on enterprise-grade infrastructure.
                </p>
                <a 
                  href="#" 
                  className="inline-flex items-center justify-center w-full gap-2 px-4 py-3 bg-emerald-500 text-white dark:text-zinc-950 text-sm font-medium rounded-xl hover:bg-emerald-400 transition-colors shadow-lg"
                  suppressHydrationWarning
                >
                  Claim $100 Offer <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 relative overflow-hidden transition-colors duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full" />
              <h3 className="text-lg font-medium mb-2 relative z-10">Join 15,000+ Engineers</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 relative z-10">
                Get the weekly teardown of the best new agents, workflows, and monetization strategies.
              </p>
              <form className="space-y-3 relative z-10">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                  suppressHydrationWarning
                />
                <button className="w-full px-4 py-3 bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium rounded-xl dark:hover:bg-white transition-colors shadow-lg" suppressHydrationWarning>
                  Subscribe Free
                </button>
                <p className="text-[10px] text-center text-zinc-500 font-mono uppercase tracking-widest mt-2">No spam. Unsubscribe anytime.</p>
              </form>
            </div>
          </aside>

        </main>

        {/* Footer */}
        <footer className="border-t border-zinc-200 dark:border-zinc-800/50 bg-zinc-50 dark:bg-zinc-950 py-12 mt-auto transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-zinc-200 dark:bg-zinc-800 rounded-sm flex items-center justify-center text-zinc-500 dark:text-zinc-400 font-mono font-bold text-xs">
                OC
              </div>
              <span className="font-mono text-sm text-zinc-500">© 2026 Open Claw Directory</span>
            </div>
            <div className="flex gap-6 text-sm font-mono text-zinc-500">
              <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300" suppressHydrationWarning>Privacy</Link>
              <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300" suppressHydrationWarning>Terms</Link>
              <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300" suppressHydrationWarning>Affiliate Disclosure</Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
