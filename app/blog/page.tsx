import React from 'react';
import Link from 'next/link';

// 1. DUMMY DATA
const blogPosts = [
  {
    id: 1,
    title: "How AI Agents Automate Job Applications",
    excerpt: "Stop applying manually. See how autonomous agents are parsing resumes and filling 500+ applications a day.",
    date: "Jan 3, 2026",
    category: "Automation",
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Optimizing Your Resume for ATS Algorithms",
    excerpt: "The secret keywords that trigger applicant tracking systems to flag your profile as a top candidate.",
    date: "Dec 28, 2025",
    category: "Career Tech",
    readTime: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "The Future of Interviewing: AI vs AI",
    excerpt: "What happens when an AI recruiter interviews an AI candidate? The results might surprise you.",
    date: "Dec 15, 2025",
    category: "Future Work",
    readTime: "4 min read",
    imageUrl: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Salary Negotiation Scripts 2.0",
    excerpt: "Data-driven scripts backed by real-time market data to ensure you don't leave money on the table.",
    date: "Nov 20, 2025",
    category: "Finance",
    readTime: "6 min read",
    imageUrl: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Remote Work Trends in 2026",
    excerpt: "Hybrid is out. Asynchronous is in. How to position yourself for the best remote roles globally.",
    date: "Oct 12, 2025",
    category: "Trends",
    readTime: "6 min read",
    imageUrl: "https://images.unsplash.com/photo-1593642632823-8f78536788c6?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Building a Personal Brand on LinkedIn",
    excerpt: "You don't need to be an influencer. You just need to be visible. Here is the 15-minute daily strategy.",
    date: "Sep 08, 2025",
    category: "Branding",
    readTime: "3 min read",
    imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80"
  },
];

const BlogPage = () => {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
      
      {/* 2. BACKGROUND EFFECTS (The "Wireframe Tunnel" Vibe) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(#1e3a8a 1px, transparent 1px), linear-gradient(90deg, #1e3a8a 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
            maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)' // Fades grid at edges
          }}
        />
        {/* The "Glow" from the center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/20 blur-[120px] rounded-full" />
      </div>

      {/* 3. NAVBAR (Matches the screenshot) */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          {/* Logo Icon */}
          <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center font-bold text-white text-sm">
            JA
          </div>
          <span className="text-xl font-bold tracking-tight">JobAccelerator</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <Link href="#" className="hover:text-white transition-colors">Features</Link>
          <Link href="#" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="#" className="text-white">Blog</Link>
        </div>

        <div className="flex items-center gap-6">
          <Link href="#" className="text-sm font-medium hover:text-gray-300 hidden sm:block">Sign In</Link>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.5)]">
            Start Free Trial
          </button>
        </div>
      </nav>

      {/* 4. HERO SECTION */}
      <div className="relative z-10 pt-20 pb-24 text-center px-4">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300 mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Powered by AI Agents
        </div>
        
        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Automate Your Knowledge.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-green-400 to-blue-500">
            Learn 3x Faster.
          </span>
        </h1>
        
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
          Stay ahead of the curve with insights on AI job search, resume optimization, 
          and the future of automated career growth.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-full font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] w-full sm:w-auto">
            Read Latest Posts
          </button>
          <button className="bg-black border border-white/20 hover:border-white/40 text-white px-8 py-3.5 rounded-full font-semibold transition-all w-full sm:w-auto">
            Subscribe to Newsletter
          </button>
        </div>
      </div>

      {/* 5. BLOG GRID SECTION */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 pb-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <div 
              key={post.id} 
              className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-48 w-full overflow-hidden">
                <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold rounded-full text-white">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                  {post.excerpt}
                </p>

                <Link 
                  href={`/blog/${post.id}`} 
                  className="inline-flex items-center text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Read Article 
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default BlogPage;