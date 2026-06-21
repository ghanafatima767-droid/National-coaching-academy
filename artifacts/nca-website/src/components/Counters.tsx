import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const counters = [
  { value: 500, suffix: "+", label: "Students Enrolled" },
  { value: 95, suffix: "%", label: "Pass Rate" },
  { value: 10, suffix: "+", label: "Years of Excellence" },
  { value: 6, suffix: "", label: "Programs Offered" },
  { value: 50, suffix: "+", label: "Expert Faculty" }
];

function CounterItem({ target, suffix, label }: { target: number, suffix: string, label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // ms
      const increment = target / (duration / 16); // 60fps approx

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-heading font-black text-white mb-2">
        {count}{suffix}
      </div>
      <div className="text-cyan-200 font-subheading text-sm md:text-base font-medium tracking-wide">
        {label}
      </div>
    </div>
  );
}

export default function Counters() {
  return (
    <section id="results" className="py-20 bg-primary relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-wrap justify-center gap-12 md:gap-24">
          {counters.map((c, i) => (
            <CounterItem key={i} target={c.value} suffix={c.suffix} label={c.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
