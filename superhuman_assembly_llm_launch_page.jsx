export default function LaunchPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-blue-950 text-white">
      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-24">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Superhuman Assembly Optimizer
        </h1>
        <p className="text-xl md:text-2xl text-blue-300 max-w-3xl">
          An AI system that transforms high-level code into ultra-optimized,
          architecture-specific assembly — beyond human limits.
        </p>
        <div className="mt-10 flex gap-6">
          <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl shadow-2xl text-lg font-semibold">
            Request Early Access
          </button>
          <button className="px-8 py-4 border border-blue-400 hover:bg-blue-900 rounded-2xl text-lg">
            View Technical Overview
          </button>
        </div>
      </section>

      {/* VISION SECTION */}
      <section className="px-6 md:px-20 py-20 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6">What It Is</h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            A specialized large language model trained to generate and optimize
            CPU-specific assembly code. It analyzes high-level C/C++ functions,
            models micro-architectural behavior, and produces performance-tuned
            assembly that competes with — and often surpasses — elite human
            experts.
          </p>
        </div>
        <div className="bg-slate-800/60 p-8 rounded-2xl shadow-2xl">
          <pre className="text-sm text-green-400">
{`C/C++ Source
        ↓
AI Optimization Engine
        ↓
Architecture-Specific Assembly
        ↓
Automated Benchmark & Feedback
        ↓
Iterative Performance Refinement`}
          </pre>
        </div>
      </section>

      {/* CYBERSPACE TEAM VISUAL SECTION */}
      <section className="relative py-24 px-6 md:px-20 bg-black/60">
        <h2 className="text-4xl font-bold text-center mb-12">Human + AI Collaboration</h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-blue-900/40 p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-semibold mb-4">Developers</h3>
            <p className="text-slate-300">
              Engineers provide high-level algorithms, domain knowledge,
              and system constraints.
            </p>
          </div>
          <div className="bg-blue-900/40 p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-semibold mb-4">AI Core</h3>
            <p className="text-slate-300">
              The model explores millions of instruction sequences,
              scheduling paths, and vectorization strategies.
            </p>
          </div>
          <div className="bg-blue-900/40 p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-semibold mb-4">Performance Engine</h3>
            <p className="text-slate-300">
              Automated benchmarking validates speed, efficiency,
              and correctness across architectures.
            </p>
          </div>
        </div>
      </section>

      {/* ELEVATOR PITCH SECTION */}
      <section className="px-6 md:px-32 py-24 text-center">
        <h2 className="text-4xl font-bold mb-8">Elevator Pitch</h2>
        <p className="text-2xl text-blue-300 font-semibold mb-6">
          We are building the world’s first AI-native compiler backend.
        </p>
        <p className="text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed">
          Our system converts high-level source code into assembly optimized
          for real-world micro-architectures using data-driven reinforcement
          learning and automated performance feedback. It explores instruction
          combinations beyond human intuition, delivering measurable gains in
          execution speed, memory efficiency, and hardware utilization.
          
          The future of performance engineering is not manual tuning —
          it is intelligent optimization.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 border-t border-slate-700 text-slate-400">
        © 2026 Superhuman Assembly Optimizer — Built for the next era of
        performance computing.
      </footer>
    </div>
  );
}
