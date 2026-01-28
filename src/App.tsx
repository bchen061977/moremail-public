import React, { useState, useEffect } from 'react';
import { 
  Check, Zap, Layers, Menu, X, ArrowRight, Star, ShieldCheck, 
  TrendingUp, Database, Cpu, MessageSquareQuote, Bot, UserCheck, Sparkles,
  ShoppingBag, Globe, Store, Plus, Minus, HelpCircle, LayoutDashboard,
  Clock, MousePointer2, Mail
} from 'lucide-react';

// --- Types & Data ---

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

const pricingData: PricingTier[] = [
  {
    name: "Starter",
    price: "$49",
    description: "Essential automation for solo sellers reclaiming their weekends.",
    features: ["500 AI-Powered Replies", "Amazon & eBay Sync", "Basic Tone Matching", "7-day Memory"],
    cta: "Start Free Trial"
  },
  {
    name: "Growth",
    price: "$149",
    description: "The sweet spot for scaling brands across 4+ channels.",
    features: ["2,500 AI-Powered Replies", "Shopify & Walmart Sync", "Advanced Neural Learning", "30-day Context Window", "Priority Support"],
    cta: "Scale My Brand",
    highlighted: true
  },
  {
    name: "Scale",
    price: "$399",
    description: "Deep automation for power sellers moving massive volume.",
    features: ["10,000 AI-Powered Replies", "All Marketplace Connectors", "Unlimited Data Ingestion", "Custom Brand Persona", "Account Manager"],
    cta: "Go Pro"
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Full-scale neural infrastructure for global agencies.",
    features: ["Unlimited Capacity", "Private API Access", "Custom LLM Training", "White-label Dashboard", "24/7 Phone Support"],
    cta: "Contact Sales"
  }
];

const faqs = [
  {
    question: "How does MOREMAIL know my specific store policies?",
    answer: "During the 24-hour ingestion phase, our neural engine scans your historical sent folder. It identifies patterns in how you handle returns, shipping windows, and specific product FAQs to build a 'Policy Map' unique to your brand."
  },
  {
    question: "Will Amazon or eBay flag me for using AI?",
    answer: "No. Unlike low-quality bots, MOREMAIL generates unique, human-like responses that are sent through official APIs. Because the content is brand-consistent, it actually improves your 'Seller Health' metrics."
  },
  {
    question: "Can I review the emails before they are sent?",
    answer: "Absolutely. You can set the system to 'Draft Mode' for one-click approval, or 'Auto-Pilot' for common inquiries like tracking and delivery status."
  },
  {
    question: "What happens if the AI doesn't know the answer?",
    answer: "If the AI's confidence score falls below 85%, it automatically flags the ticket for human intervention and provides a summary so your team can jump in."
  }
];

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [demoType, setDemoType] = useState<'generic' | 'neural'>('generic');
  const [displayText, setDisplayText] = useState("");
  const [email, setEmail] = useState("");

  const genericText = "Hello, thank you for your message regarding the late order. We apologize for the delay. Please wait 3-5 business days for an update. Regards, Customer Service.";
  const neuralText = "Hey Sarah! Totally get the frustration with the delay on your 'Vintage Denim' jacket. Since you're a repeat buyer, I’ve personally checked the tracking—it's stuck at the Chicago hub. I’m sending a fresh one via Priority today so you have it by Friday. Hope that helps! — Alex @ RetroThreads";

  useEffect(() => {
    setDisplayText("");
    const target = demoType === 'generic' ? genericText : neuralText;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(target.slice(0, i));
      i++;
      if (i > target.length) clearInterval(interval);
    }, 12);
    return () => clearInterval(interval);
  }, [demoType]);

  const handleStartTrial = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Starting trial for:", email);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* 1. MOBILE MENU OVERLAY */}
      <div className={`fixed inset-0 z-[60] transition-all duration-500 ${isMenuOpen ? 'visible' : 'invisible'}`}>
        <div 
          className={`absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsMenuOpen(false)}
        />
        <div className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white p-10 shadow-2xl transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex justify-between items-center mb-16">
            <div className="flex items-center gap-2 font-black text-2xl tracking-tighter italic">
              <Zap className="text-indigo-600 fill-indigo-600" size={28} />
              <span>MORE<span className="text-indigo-600">MAIL</span></span>
            </div>
            <button onClick={() => setIsMenuOpen(false)} className="p-3 bg-slate-100 rounded-full hover:rotate-90 transition-transform"><X size={24} /></button>
          </div>
          <nav className="flex flex-col gap-10 text-3xl font-black tracking-tight">
            <a href="#workflow" onClick={() => setIsMenuOpen(false)}>Process</a>
            <a href="#demo" onClick={() => setIsMenuOpen(false)}>Live Demo</a>
            <a href="#dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</a>
            <a href="#pricing" onClick={() => setIsMenuOpen(false)}>Pricing</a>
            <button className="mt-6 bg-indigo-600 text-white py-5 rounded-3xl text-xl shadow-xl shadow-indigo-200">Get Started</button>
          </nav>
        </div>
      </div>

      {/* 2. NAVIGATION */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex justify-between h-20 items-center">
          <div className="flex items-center gap-2 font-black text-2xl tracking-tighter italic group cursor-pointer">
            <div className="bg-indigo-600 p-1.5 rounded-xl text-white transform group-hover:rotate-12 transition-transform">
              <Zap size={24} fill="currentColor" />
            </div>
            <span className="text-slate-900">MORE<span className="text-indigo-600">MAIL</span></span>
          </div>
          <div className="hidden md:flex space-x-10 font-bold text-sm uppercase tracking-[0.2em] text-slate-400">
            <a href="#workflow" className="hover:text-indigo-600 transition">Engine</a>
            <a href="#demo" className="hover:text-indigo-600 transition">Compare</a>
            <a href="#dashboard" className="hover:text-indigo-600 transition">Dashboard</a>
            <a href="#pricing" className="hover:text-indigo-600 transition">Pricing</a>
          </div>
          <button className="hidden md:block bg-slate-900 text-white px-8 py-3 rounded-2xl font-black hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-100">Get Started</button>
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(true)}><Menu size={28} /></button>
        </div>
      </nav>

      {/* 3. HERO SECTION WITH DARKER BLUE BORDER FORM */}
      <header className="relative pt-44 pb-32 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-5 py-2 rounded-full text-xs font-black tracking-widest mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            V2.0 NEURAL ENGINE IS LIVE
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.85] mb-8 text-slate-900">
            Scale Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500 italic">Inbox to Infinity.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            MOREMAIL uses deep neural ingestion to clone your brand voice and automate support on Amazon, eBay, and Shopify.
          </p>

          <div className="max-w-xl mx-auto mb-12">
            <form 
              onSubmit={handleStartTrial} 
              className="relative flex flex-col sm:flex-row gap-3 p-2 bg-white rounded-[2rem] sm:rounded-full border-2 border-indigo-900/20 shadow-xl shadow-indigo-900/5 focus-within:border-indigo-600 focus-within:shadow-indigo-900/10 transition-all duration-300"
            >
              <div className="flex items-center flex-grow px-6 py-4 sm:py-0">
                <Mail className="text-slate-400 mr-3" size={20} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email" 
                  className="bg-transparent w-full outline-none text-lg font-bold placeholder:text-slate-400 placeholder:font-medium text-slate-900"
                />
              </div>
              <button type="submit" className="bg-indigo-600 text-white px-8 py-5 sm:py-4 rounded-[1.5rem] sm:rounded-full text-lg font-black hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-300 transition-all flex items-center justify-center gap-2 group whitespace-nowrap">
                Start Your Free Trial
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </form>
            <p className="mt-4 text-sm font-bold text-slate-400 italic">No credit card required. 14-day full access.</p>
          </div>

          <div className="flex justify-center items-center gap-8">
            <div className="text-left flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" />
                ))}
              </div>
              <div>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-xs font-black text-slate-400 uppercase tracking-tighter">1,200+ PowerSellers</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 4. INTEGRATIONS SHOWCASE */}
      <section className="py-20 border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-12">Native Two-Way Sync With</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
             {['Amazon', 'Shopify', 'eBay', 'TikTok Shop', 'Walmart'].map(name => (
               <span key={name} className="text-2xl font-black tracking-tighter">{name}</span>
             ))}
          </div>
        </div>
      </section>

      {/* 5. NEURAL INGESTION WORKFLOW */}
      <section id="workflow" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-sm font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">The Neural Engine</h2>
            <h3 className="text-4xl md:text-6xl font-black tracking-tighter">Clone Your Brand Voice</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: <Database />, step: "01. Deep Ingestion", text: "We securely sync with your historical data to learn your specific vocabulary and unique policies." },
              { icon: <Cpu />, step: "02. Neural Mapping", text: "Our AI builds a custom 'Tone Vector' to perfectly mimic your specific brand warmth and style." },
              { icon: <MessageSquareQuote />, step: "03. Autonomous Reply", text: "Inquiries are matched against your map to generate near-perfect drafts with 98% accuracy." }
            ].map((item, i) => (
              <div key={i} className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 hover:border-indigo-200 transition-all group">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform">{item.icon}</div>
                <h4 className="text-2xl font-black mb-4">{item.step}</h4>
                <p className="text-slate-500 leading-relaxed font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DASHBOARD PREVIEW */}
      <section id="dashboard" className="py-32 px-6 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-indigo-400 font-black tracking-widest text-xs mb-6 uppercase">
                <LayoutDashboard size={16} /> Command Center
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight mb-8">
                Your Inbox, <br /><span className="text-indigo-400 italic">Solved.</span>
              </h2>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed font-medium">
                Our dashboard gives you a bird's-eye view of every interaction. Watch the AI handle the noise while you jump in only when it matters.
              </p>
              <div className="space-y-6 text-indigo-100/80">
                <div className="flex gap-4 items-center">
                   <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-indigo-400"><Clock size={24}/></div>
                   <div><p className="font-bold text-white">2.4 Minute Avg Response Time</p><p className="text-slate-500 text-sm italic">Industry average: 12 Hours</p></div>
                </div>
                <div className="flex gap-4 items-center">
                   <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-indigo-400"><MousePointer2 size={24}/></div>
                   <div><p className="font-bold text-white">One-Click Approvals</p><p className="text-slate-500 text-sm italic">Review drafts in seconds</p></div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/5 border border-white/10 rounded-[3rem] p-4 backdrop-blur-xl shadow-2xl">
                <div className="bg-slate-800 rounded-[2.5rem] overflow-hidden border border-white/10 aspect-video flex flex-col shadow-inner">
                  <div className="h-12 border-b border-white/10 flex items-center px-6 gap-2 bg-slate-900/50">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" /><div className="w-3 h-3 rounded-full bg-yellow-500/50" /><div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <div className="p-8 flex-grow space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-24 bg-indigo-600/20 rounded-2xl border border-indigo-500/30 p-4 flex flex-col justify-center">
                        <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest mb-1">Replies Sent</p>
                        <p className="text-3xl font-black">1,204</p>
                      </div>
                      <div className="h-24 bg-emerald-600/20 rounded-2xl border border-emerald-500/30 p-4 flex flex-col justify-center">
                        <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-widest mb-1">Sentiment</p>
                        <p className="text-3xl font-black text-emerald-400">98%</p>
                      </div>
                      <div className="h-24 bg-slate-700/50 rounded-2xl border border-white/10 p-4 flex flex-col justify-center">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Time Saved</p>
                        <p className="text-3xl font-black">42h</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LIVE COMPARISON PLAYGROUND */}
      <section id="demo" className="py-32 px-6 bg-slate-50 overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-tight">Human connection, <br /><span className="text-indigo-600 italic">at AI speed.</span></h2>
            <div className="space-y-4">
              <button onClick={() => setDemoType('generic')} className={`w-full flex items-center gap-4 p-6 rounded-2xl border-2 transition-all ${demoType === 'generic' ? 'border-slate-900 bg-slate-900 text-white shadow-xl' : 'bg-white border-slate-200 hover:border-indigo-200'}`}>
                <Bot size={24} /> <span className="text-lg font-bold">Standard Bot Reply</span>
              </button>
              <button onClick={() => setDemoType('neural')} className={`w-full flex items-center gap-4 p-6 rounded-2xl border-2 transition-all ${demoType === 'neural' ? 'border-indigo-600 bg-indigo-50 shadow-xl' : 'bg-white border-slate-200 hover:border-indigo-200'}`}>
                <Sparkles className="text-indigo-600" size={24} /> <span className="text-lg font-bold">MOREMAIL Neural Engine</span>
              </button>
            </div>
          </div>
          <div className="bg-slate-900 rounded-[2.5rem] p-2 shadow-2xl">
            <div className="bg-white rounded-[2rem] h-[450px] flex flex-col overflow-hidden">
              <div className="bg-slate-50 p-6 border-b flex justify-between items-center"><span className="font-bold text-sm italic text-slate-600">Sarah (Amazon Customer)</span><span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Inquiry #44102</span></div>
              <div className="p-8 flex-grow">
                <div className="bg-slate-100 p-4 rounded-2xl mb-6 max-w-[80%] text-sm font-medium italic text-slate-700">"My jacket hasn't arrived and I need it for a concert on Friday! Help??"</div>
                <div className="flex justify-end">
                  <div className={`p-5 rounded-2xl max-w-[85%] text-sm font-medium leading-relaxed ${demoType === 'neural' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-white'}`}>
                    {displayText} <span className="animate-pulse">|</span>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t flex justify-center">
                <div className={`text-xs font-black px-4 py-2 rounded-full flex items-center gap-2 ${demoType === 'neural' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                  {demoType === 'neural' ? <UserCheck size={14} /> : <Bot size={14} />} {demoType === 'neural' ? '98% Match - Brand Voice' : 'Standard AI'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PRICING SECTION */}
      <section id="pricing" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-5xl font-black tracking-tight mb-6 italic text-indigo-600">Scale Without Limits</h2>
          <p className="text-xl text-slate-500 font-medium italic">Join the next generation of omnichannel sellers.</p>
        </div>
        <div className="grid xl:grid-cols-4 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {pricingData.map((tier, idx) => (
            <div key={idx} className={`relative p-10 rounded-[2.5rem] border-2 flex flex-col transition-all duration-500 ${tier.highlighted ? 'bg-slate-900 text-white border-slate-900 scale-105 shadow-2xl z-10' : 'bg-white border-slate-100 hover:border-indigo-200 shadow-sm'}`}>
              {tier.highlighted && <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-black px-6 py-2 rounded-full uppercase tracking-widest">Most Popular</span>}
              <h3 className="text-xl font-bold mb-4 uppercase tracking-widest opacity-70 italic">{tier.name}</h3>
              <div className="mb-6"><span className="text-5xl font-black tracking-tighter">{tier.price}</span>{tier.price !== "Custom" && <span className="text-lg opacity-60 ml-1">/mo</span>}</div>
              <p className="text-lg mb-8 leading-relaxed font-medium opacity-80">{tier.description}</p>
              <ul className="space-y-5 mb-10 flex-grow">
                {tier.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-4 font-bold text-sm">
                    <div className="mt-1 bg-indigo-500 rounded-full p-0.5 text-white"><Check size={14} strokeWidth={4} /></div> {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-5 rounded-2xl font-black text-lg transition-all ${tier.highlighted ? 'bg-indigo-600 text-white hover:bg-indigo-500 hover:shadow-xl hover:shadow-indigo-500/20' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>{tier.cta}</button>
            </div>
          ))}
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="py-32 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><HelpCircle size={20} /></div>
            <span className="font-black uppercase tracking-[0.2em] text-indigo-600 text-sm">Common Objections</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-center mb-16 italic">Trust the Engine.</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className={`border-2 rounded-[2rem] transition-all duration-300 overflow-hidden ${openFaq === idx ? 'border-indigo-600 bg-white shadow-xl shadow-indigo-100' : 'border-slate-200 hover:border-indigo-100 bg-transparent'}`}>
                <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full px-8 py-7 flex justify-between items-center text-left">
                  <span className={`text-xl font-bold tracking-tight ${openFaq === idx ? 'text-indigo-600' : 'text-slate-900'}`}>{faq.question}</span>
                  <div className={`p-2 rounded-full transition-colors ${openFaq === idx ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {openFaq === idx ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>
                <div className={`transition-all duration-300 ease-in-out ${openFaq === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                  <p className="px-8 pb-8 text-lg text-slate-500 font-medium leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="py-20 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-2 font-black text-2xl tracking-tighter italic group cursor-pointer">
            <Zap className="text-indigo-600" size={28} fill="currentColor" />
            <span className="text-slate-900">MORE<span className="text-indigo-600">MAIL</span></span>
          </div>
          <p className="text-slate-400 font-bold text-sm tracking-tight italic">© 2026 MOREMAIL TECHNOLOGIES. INBOX TO INFINITY.</p>
          <div className="flex gap-8 text-sm font-black text-slate-300 uppercase tracking-widest">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
