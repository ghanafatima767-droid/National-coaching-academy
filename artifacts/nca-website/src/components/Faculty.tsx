import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const faculty = [
  {
    name: "Prof. Zawar Khan",
    title: "Principal & Director",
    subject: "Chemistry",
    qualification: "M.Phil Chemistry",
    experience: "15+ Years Experience",
  },
  {
    name: "Dr. Ahmad Ali",
    title: "Head of Science",
    subject: "Biology",
    qualification: "Ph.D. Zoology",
    experience: "12+ Years Experience",
  },
  {
    name: "Engr. Salman Tariq",
    title: "Senior Lecturer",
    subject: "Mathematics & Physics",
    qualification: "MSc Engineering",
    experience: "10+ Years Experience",
  },
  {
    name: "Mr. Usman Shah",
    title: "Language Expert",
    subject: "English",
    qualification: "MA English Literature",
    experience: "8+ Years Experience",
  }
];

export default function Faculty() {
  return (
    <section id="faculty" className="py-24 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 dark:text-white mb-4">
              Our Expert <span className="text-primary">Faculty</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 font-subheading">
              Learn from passionate educators dedicated to your academic success.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {faculty.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all duration-300 group">
                <div className="aspect-square bg-slate-200 relative overflow-hidden">
                  <img 
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(member.name)}&backgroundColor=2563eb&fontFamily=Arial&fontSize=40`}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                    <p className="text-sm font-semibold text-cyan-400">{member.subject}</p>
                  </div>
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-heading font-bold text-slate-900 dark:text-white mb-1">{member.name}</h3>
                  <p className="text-primary font-medium text-sm mb-3">{member.title}</p>
                  <div className="space-y-1">
                    <p className="text-sm text-slate-500 dark:text-slate-400">{member.qualification}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{member.experience}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
