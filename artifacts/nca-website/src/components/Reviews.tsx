import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Ahmad Khan",
    program: "FSc Pre-Medical",
    text: "NCA Mardan completely transformed my approach to studies. The teachers are incredibly supportive and the notes provided are concise and exam-focused. I secured 980 marks!"
  },
  {
    name: "Sana Bibi",
    program: "Matriculation (Science)",
    text: "The regular testing system at NCA prepared me so well that the actual board exams felt easy. Thank you to all the faculty for their guidance."
  },
  {
    name: "Usman Ali",
    program: "ICS",
    text: "Best computer science faculty in Mardan. The practical approach to programming concepts helped me clear my basics and score top grades."
  },
  {
    name: "Fatima Gul",
    program: "MDCAT Preparation",
    text: "The entry test prep was intense but exactly what was needed. The mock tests were very similar to the real MDCAT. Highly recommended!"
  },
  {
    name: "Hamza Yousaf",
    program: "FSc Pre-Engineering",
    text: "Physics and Math used to be my weak points, but the conceptual teaching at NCA changed that. Best academy in the region without a doubt."
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white dark:bg-slate-950 overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-6 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 dark:text-white mb-4">
              Student <span className="text-primary">Success Stories</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 font-subheading">
              Don't just take our word for it. Hear from our successful students.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative w-full overflow-hidden flex pb-8">
        {/* Left/Right fading gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10 pointer-events-none"></div>

        <motion.div 
          className="flex gap-6 whitespace-nowrap px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            ease: "linear", 
            duration: 30, 
            repeat: Infinity 
          }}
        >
          {/* Double array to create seamless loop */}
          {[...reviews, ...reviews].map((review, index) => (
            <div 
              key={index} 
              className="w-[300px] md:w-[400px] shrink-0 p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm"
            >
              <div className="flex text-amber-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-slate-600 dark:text-slate-300 font-subheading italic mb-6 whitespace-normal line-clamp-4 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-900 dark:text-white text-sm">{review.name}</h4>
                  <p className="text-xs text-slate-500">{review.program}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
