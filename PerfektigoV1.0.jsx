export default function LaunchPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-blue-950 text-white">
      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-28">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Perfektigo
        </h1>
        <p className="text-xl md:text-2xl text-blue-300 max-w-3xl">
          Intelligent performance optimization for modern software.
        </p>
        <p className="mt-6 text-lg text-slate-300 max-w-2xl">
          Perfektigo is an AI-powered system that refines software at its lowest level,
          helping applications run faster, leaner, and more efficiently on real hardware.
        </p>
        <div className="mt-12 flex gap-6">
          <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl shadow-2xl text-lg font-semibold">
            Request Early Access
          </button>
          <button className="px-8 py-4 border border-blue-400 hover:bg-blue-900 rounded-2xl text-lg">
            View Technical Overview
          </button>
        </div>
      </section>

      {/* WHAT IT DOES */}
      <section className="px-6 md:px-20 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6">What Perfektigo Does</h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            Developers write software in high-level languages. Compilers translate it
            into machine instructions. Perfektigo enhances that final step.
          </p>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed">
            By combining machine learning with traditional compiler techniques,
            Perfektigo analyzes code patterns and hardware behavior to produce
            highly optimized instruction sequences tailored to specific processors.
          </p>
        </div>
        <div className="bg-slate-800/60 p-8 rounded-2xl shadow-2xl">
          <pre className="text-sm text-green-400">
{`Your Source Code
        ↓
Standard Compilation
        ↓
Perfektigo Optimization Layer
        ↓
Hardware-Specific Instructions
        ↓
Measured Performance Gains`}
          </pre>
        </div>
      </section>

      {/* CYBERSPACE VISION */}
      <section className="relative py-28 px-6 md:px-20 bg-black/60">
        <h2 className="text-4xl font-bold text-center mb-14">
          A New Performance Workspace
        </h2>
        <p className="text-center text-slate-300 max-w-4xl mx-auto mb-16 text-lg leading-relaxed">
          Imagine a bright, transparent digital workspace where developers and
          intelligent systems collaborate in real time. Engineers focus on solving
          problems. Perfektigo focuses on extracting every ounce of performance
          from the underlying hardware.
        </p>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-blue-900/40 p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-semibold mb-4">Clarity</h3>
            <p className="text-slate-300">
              Clear visibility into how code interacts with processors,
              memory, and execution pipelines.
            </p>
          </div>
          <div className="bg-blue-900/40 p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-semibold mb-4">Collaboration</h3>
            <p className="text-slate-300">
              Human insight guides system goals. The AI explores optimization
              paths at scale.
            </p>
          </div>
          <div className="bg-blue-900/40 p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-semibold mb-4">Continuous Refinement</h3>
            <p className="text-slate-300">
              Performance is measured, validated, and improved through
              iterative feedback.
            </p>
          </div>
        </div>
      </section>

      {/* ELEVATOR PITCH */}
      <section className="px-6 md:px-32 py-28 text-center">
        <h2 className="text-4xl font-bold mb-8">In One Sentence</h2>
        <p className="text-2xl text-blue-300 font-semibold mb-8">
          Perfektigo makes software run better — automatically.
        </p>
        <p className="text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed">
          We are building an intelligent optimization layer that enhances
          traditional compilation pipelines. By combining data-driven models
          with rigorous validation and benchmarking, Perfektigo helps
          organizations unlock measurable performance improvements without
          manual low-level tuning.
        </p>
      </section>

      {/* ROADMAP */}
      <section className="px-6 md:px-32 py-24 bg-slate-900/60">
        <h2 className="text-4xl font-bold text-center mb-12">Version 1.0 Focus</h2>
        <div className="max-w-4xl mx-auto text-slate-300 text-lg leading-relaxed space-y-6">
          <p>
            • Targeted optimization for selected processor architectures.
          </p>
          <p>
            • Integration as a post-compilation optimization layer.
          </p>
          <p>
            • Benchmark-driven validation against industry-standard toolchains.
          </p>
          <p>
            • Transparent technical documentation via the Technical Overview.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 border-t border-slate-700 text-slate-400">
        © 2026 Perfektigo — Intelligent Optimization Infrastructure.
      </footer>
    </div>
  );
}
