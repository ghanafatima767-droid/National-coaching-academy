import { motion } from "framer-motion";
import { GraduationCap, TrendingUp, Users, Lightbulb, Wallet, BookOpenCheck } from "lucide-react";

const reasons = [
  {
    title: "Expert Faculty",
    description: "Learn from highly qualified educators with over 10+ years of proven teaching experience.",
    icon: GraduationCap,
  },
  {
    title: "Proven Results",
    description: "Consistent 95%+ pass rate in board exams and top positions in university entry tests.",
    icon: TrendingUp,
  },
  {
    title: "Small Batch Sizes",
    description: "Focused attention with limited students per class ensuring personalized mentoring.",
    icon: Users,
  },
  {
    title: "Modern Methods",
    description: "Interactive teaching methodologies moving beyond traditional rote memorization.",
    icon: Lightbulb,
  },
  {
    title: "Affordable Fee",
    description: "Premium education accessible through a reasonable and structured fee system.",
    icon: Wallet,
  },
  {
    title: "Study Material",
    description: "Comprehensive, updated, and exam-focused notes provided for all subjects.",
    icon: BookOpenCheck,
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
              Why Choose <span className="text-cyan-400">NCA</span>?
            </h2>
            <p className="text-lg text-slate-300 font-subheading">
              We don't just teach; we transform potential into excellence.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:border-cyan-400/50"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-primary/30">
                  <Icon className="text-cyan-400" size={24} />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-3">{reason.title}</h3>
                <p className="text-slate-400 leading-relaxed font-subheading text-sm">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
