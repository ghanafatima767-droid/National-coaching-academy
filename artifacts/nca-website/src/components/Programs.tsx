import { motion } from "framer-motion";
import { BookText, Microscope, MonitorPlay, Calculator, Target, MessageSquare } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const programs = [
  {
    title: "Matriculation",
    description: "9th & 10th Grade coaching for Science and Arts groups with focused board exam preparation.",
    duration: "2 Years",
    icon: BookText,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
  },
  {
    title: "FSc Pre-Medical & Pre-Engineering",
    description: "Comprehensive intermediate studies preparing students for professional medical and engineering colleges.",
    duration: "2 Years",
    icon: Microscope,
    color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
  },
  {
    title: "ICS (Computer Science)",
    description: "In-depth computer science intermediate program covering programming, databases, and mathematics.",
    duration: "2 Years",
    icon: MonitorPlay,
    color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400"
  },
  {
    title: "ICOM (Commerce)",
    description: "Foundational business and commerce education for future entrepreneurs and accounting professionals.",
    duration: "2 Years",
    icon: Calculator,
    color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
  },
  {
    title: "Entry Test Preparation",
    description: "Intensive preparatory classes for MDCAT, ECAT, NTS, and other university entrance examinations.",
    duration: "3-4 Months",
    icon: Target,
    color: "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400"
  },
  {
    title: "Spoken English & Comm.",
    description: "Specialized courses to enhance English fluency, presentation skills, and confidence for professional environments.",
    duration: "3 Months",
    icon: MessageSquare,
    color: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 dark:text-white mb-4">
              Academic <span className="text-primary">Programs</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 font-subheading">
              Comprehensive educational tracks designed to build strong foundations and guarantee excellent academic results.
            </p>
          </motion.div>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full flex flex-col hover:-translate-y-2 transition-transform duration-300 hover:shadow-xl border-slate-200 dark:border-slate-800">
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${program.color}`}>
                      <Icon size={28} />
                    </div>
                    <CardTitle className="text-xl font-heading">{program.title}</CardTitle>
                    <CardDescription className="font-subheading text-slate-500 font-medium pt-1">
                      Duration: {program.duration}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-slate-600 dark:text-slate-400">
                      {program.description}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full font-semibold border-primary text-primary hover:bg-primary hover:text-white transition-colors">
                      Learn More
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
