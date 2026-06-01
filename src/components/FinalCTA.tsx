import { motion } from "motion/react";

export function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-brand-blue/5 border-t border-brand-blue/20" />
      <div className="absolute -top-[200px] left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-violet/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white">
          Ready to decode your repository?
        </h2>
        <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
          Join thousands of developers saving hours of onboarding time. Analyze your first codebase entirely free.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => {
              document.getElementById('root')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition-[background-color,transform] hover:scale-105 active:scale-95 shadow-xl shadow-white/10"
          >
            Start Analyzing for Free
          </button>
        </div>
      </div>
    </section>
  );
}
