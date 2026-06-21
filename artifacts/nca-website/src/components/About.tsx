import { motion } from "framer-motion";
import { CheckCircle, Users, Award, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const stats = [
    { icon: Award, label: "Years of Excellence", value: "10+" },
    { icon: Users, label: "Students Enrolled", value: "500+" },
    { icon: CheckCircle, label: "Pass Rate", value: "95%" },
    { icon: BookOpen, label: "Programs Offered", value: "6" },
  ];

  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white">
              About <span className="text-primary">NCA Mardan</span>
            </h2>
            <p className="text-lg font-subheading text-slate-600 dark:text-slate-300 leading-relaxed">
              Founded with a vision to provide unparalleled educational quality in Khyber Pakhtunkhwa, the National Coaching Academy (NCA) stands as a beacon of academic excellence.
            </p>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              We believe in nurturing potential, fostering critical thinking, and guiding students towards their highest aspirations. Our commitment goes beyond textbooks; we prepare our students for the challenges of tomorrow through rigorous training, expert mentorship, and a supportive learning environment.
            </p>
            <div className="pt-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg font-semibold">
                <Award size={20} />
                <span>Premier Institute in KPK</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border-slate-200/50 dark:border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-2">
                    <div className="p-3 bg-primary/10 rounded-full text-primary mb-2">
                      <Icon size={28} />
                    </div>
                    <h3 className="text-3xl font-heading font-bold text-slate-900 dark:text-white">{stat.value}</h3>
                    <p className="text-sm font-subheading text-slate-500 dark:text-slate-400">{stat.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
