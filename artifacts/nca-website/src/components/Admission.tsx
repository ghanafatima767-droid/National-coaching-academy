import { motion } from "framer-motion";
import { FileText, FileSearch, CheckSquare, GraduationCap } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Submit Application",
    description: "Fill out the admission form online or visit our campus in Mardan.",
    icon: FileText
  },
  {
    number: "02",
    title: "Entrance Assessment",
    description: "Take a basic diagnostic test to evaluate current academic standing.",
    icon: FileSearch
  },
  {
    number: "03",
    title: "Verification",
    description: "Submit previous academic records and required documentation.",
    icon: CheckSquare
  },
  {
    number: "04",
    title: "Enrollment",
    description: "Complete fee submission and receive your study materials.",
    icon: GraduationCap
  }
];

export default function Admission() {
  return (
    <section id="admission" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 dark:text-white mb-4">
              Admission <span className="text-primary">Process</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 font-subheading">
              A simple, straightforward path to join Mardan's top educational institute.
            </p>
          </motion.div>
        </div>

        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-slate-100 dark:bg-slate-800 -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white dark:bg-slate-900 border-4 border-slate-100 dark:border-slate-800 flex items-center justify-center mb-6 group-hover:border-primary transition-colors duration-300 shadow-lg relative">
                    <Icon className="text-primary" size={32} />
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-cyan-400 text-slate-900 flex items-center justify-center font-bold text-sm">
                      {step.number}
                    </div>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 font-subheading text-sm px-4">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
