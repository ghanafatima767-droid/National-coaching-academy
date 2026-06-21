import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, BookOpen, GraduationCap, Sparkles } from "lucide-react";

export default function Hero() {
  const scrollToPrograms = () => {
    const el = document.querySelector("#programs");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAdmission = () => {
    const el = document.querySelector("#admission");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0F172A] pt-20">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute top-[40%] -right-[20%] w-[60%] h-[60%] rounded-full bg-indigo-600/20 blur-[150px]" />
        <div className="absolute -bottom-[20%] left-[20%] w-[40%] h-[40%] rounded-full bg-cyan-500/20 blur-[100px]" />
      </div>

      {/* Floating Elements (Pure CSS via Tailwind arbitrary variants if needed, or inline styles for keyframes) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <style>{`
          @keyframes float-1 { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-20px) rotate(5deg); } }
          @keyframes float-2 { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-30px) rotate(-10deg); } }
          @keyframes float-3 { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-15px) scale(1.1); } }
        `}</style>
        
        <div className="absolute top-[20%] left-[15%] text-cyan-400/30" style={{ animation: 'float-1 6s ease-in-out infinite' }}>
          <GraduationCap size={64} strokeWidth={1} />
        </div>
        <div className="absolute top-[30%] right-[15%] text-primary/30" style={{ animation: 'float-2 8s ease-in-out infinite' }}>
          <BookOpen size={48} strokeWidth={1} />
        </div>
        <div className="absolute bottom-[25%] left-[20%] text-indigo-400/30" style={{ animation: 'float-3 5s ease-in-out infinite' }}>
          <Sparkles size={40} strokeWidth={1} />
        </div>
        <div className="absolute bottom-[30%] right-[25%] text-cyan-500/20 font-heading font-bold text-6xl" style={{ animation: 'float-1 7s ease-in-out infinite' }}>
          Σ
        </div>
        <div className="absolute top-[15%] right-[30%] text-blue-500/20 font-heading font-bold text-5xl" style={{ animation: 'float-2 6s ease-in-out infinite' }}>
          ∫
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-sm font-subheading mb-4">
            <Sparkles size={16} />
            <span>Mardan's Premier Coaching Institute</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white leading-tight tracking-tight">
            Shape Your Future With <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500">Excellence</span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl lg:text-2xl text-slate-300 font-subheading font-light max-w-2xl mx-auto mt-6"
          >
            Professional coaching, expert faculty, and proven academic success. Join NCA to turn your aspirations into achievements.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
          >
            <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 font-subheading font-semibold bg-primary hover:bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]" onClick={scrollToAdmission}>
              Apply Now
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 font-subheading font-semibold border-white/20 text-white hover:bg-white/10 backdrop-blur-sm" onClick={scrollToPrograms}>
              Explore Programs
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 cursor-pointer hover:text-white transition-colors"
        onClick={scrollToPrograms}
      >
        <span className="text-xs font-subheading uppercase tracking-widest">Scroll Discover</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
