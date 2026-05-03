export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Education Tech
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Detect Code Plagiarism
          <span className="block text-[#58a6ff]">in Seconds</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload student code submissions and instantly compare them against GitHub, Stack Overflow, and each other. Get detailed similarity reports with highlighted matches.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start for $19/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "🔍", title: "Fuzzy Matching", desc: "Advanced algorithms detect paraphrased and reformatted code, not just exact copies." },
            { icon: "🌐", title: "Online Source Scan", desc: "Cross-reference submissions against millions of GitHub repos and Stack Overflow answers." },
            { icon: "📊", title: "Similarity Reports", desc: "Visual reports with side-by-side highlighted matches and percentage scores." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-white font-bold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-3xl font-extrabold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <span className="bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Pro Plan</span>
          <div className="mt-6 mb-2">
            <span className="text-5xl font-extrabold text-white">$19</span>
            <span className="text-[#8b949e] ml-1">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to keep your class honest.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited submissions per month",
              "GitHub & Stack Overflow scanning",
              "Student-to-student comparison",
              "Downloadable PDF reports",
              "Email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-extrabold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "What programming languages are supported?",
              a: "CodeGuard supports all major languages including Python, JavaScript, Java, C++, C#, Ruby, Go, and more. Language-aware tokenization improves detection accuracy."
            },
            {
              q: "How does the online source comparison work?",
              a: "We use fuzzy matching algorithms to compare tokenized code against indexed GitHub repositories and Stack Overflow answers, flagging structural and semantic similarities even when variable names are changed."
            },
            {
              q: "Is student data kept private?",
              a: "Yes. Submissions are processed securely, never shared with third parties, and automatically deleted after 30 days. You retain full ownership of all uploaded code."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} CodeGuard. All rights reserved.
      </footer>
    </main>
  );
}
