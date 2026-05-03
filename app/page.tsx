export default function Home() {
  const faqs = [
    {
      q: 'How does it detect keyword cannibalization?',
      a: 'It crawls your blog URLs, extracts keywords using NLP, then computes semantic similarity scores between posts to surface competing content pairs.'
    },
    {
      q: 'What kind of recommendations does it give?',
      a: 'For each competing pair you get a clear action: merge posts into one authoritative piece, differentiate by targeting distinct search intent, or redirect the weaker URL.'
    },
    {
      q: 'Do I need technical SEO knowledge to use it?',
      a: 'No. Just paste your blog URLs and the tool handles the analysis. Recommendations are written in plain language so any content marketer can act on them immediately.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest font-semibold">
          SEO Tool for Content Teams
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Stop Your Blog Posts from<br />
          <span className="text-[#58a6ff]">Cannibalizing Each Other</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Paste your blog URLs and instantly discover which posts compete for the same keywords. Get clear merge, differentiate, or redirect recommendations — no SEO expertise required.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-10">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start Fixing — $9/mo
          </a>
          <span className="text-sm text-[#8b949e]">Cancel anytime. No credit card lock-in.</span>
        </div>
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            ['Crawl & Analyze', 'Scans all your blog URLs automatically'],
            ['Detect Conflicts', 'Finds posts targeting the same keywords'],
            ['Fix with Confidence', 'Actionable merge or differentiate plans']
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 text-left">
              <p className="text-white font-semibold text-sm mb-1">{title}</p>
              <p className="text-[#8b949e] text-xs">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$9<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to fix cannibalization</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited blog URL scans',
              'Keyword conflict detection',
              'Merge & differentiate recommendations',
              'Semantic similarity scoring',
              'Export reports as CSV',
              'Priority email support'
            ].map(item => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <p className="text-white font-semibold mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Blog Post Cannibalization Fixer. All rights reserved.
      </footer>
    </main>
  )
}
