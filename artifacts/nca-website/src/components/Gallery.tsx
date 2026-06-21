import { motion } from "framer-motion";
import { Users, Microscope, Trophy, GraduationCap, Library, BookOpen } from "lucide-react";

const tiles = [
  { id: 1, title: "Classroom Sessions", icon: Users, color: "from-blue-500 to-indigo-600", span: "md:col-span-2 md:row-span-2" },
  { id: 2, title: "Lab Work", icon: Microscope, color: "from-emerald-400 to-teal-500", span: "md:col-span-1 md:row-span-1" },
  { id: 3, title: "Sports Day", icon: Trophy, color: "from-amber-400 to-orange-500", span: "md:col-span-1 md:row-span-1" },
  { id: 4, title: "Annual Prize Distribution", icon: GraduationCap, color: "from-rose-400 to-red-500", span: "md:col-span-2 md:row-span-1" },
  { id: 5, title: "Study Groups", icon: BookOpen, color: "from-cyan-400 to-blue-500", span: "md:col-span-1 md:row-span-2" },
  { id: 6, title: "Library & Campus Life", icon: Library, color: "from-purple-500 to-pink-500", span: "md:col-span-1 md:row-span-2" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 dark:text-white mb-4">
              Life at <span className="text-primary">NCA</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 font-subheading">
              A vibrant environment fostering learning, collaboration, and growth.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[200px] gap-4">
          {tiles.map((tile, index) => {
            const Icon = tile.icon;
            return (
              <motion.div
                key={tile.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${tile.span}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${tile.color} opacity-80 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white group-hover:scale-110 transition-transform duration-500">
                  <Icon size={48} className="mb-4 opacity-80" strokeWidth={1.5} />
                  <h3 className="text-xl font-heading font-bold text-center tracking-wide">{tile.title}</h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
