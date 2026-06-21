import { Phone, Mail, MapPin } from "lucide-react";
import { SiFacebook, SiYoutube } from "react-icons/si";

export default function Footer() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#0F172A] text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex flex-col">
              <span className="text-3xl font-heading font-black tracking-tight text-white">NCA</span>
              <span className="text-xs font-subheading font-semibold uppercase tracking-wider text-cyan-400">National Coaching Academy</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed font-subheading mt-4">
              Mardan's premier coaching institute dedicated to shaping the future of students through quality education and expert mentoring.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="https://www.facebook.com/NCAmardanofficial/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <SiFacebook size={20} />
              </a>
              <a href="http://www.youtube.com/@NCAmardan" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <SiYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm font-subheading">
              <li><a href="#about" onClick={(e) => handleScrollTo(e, "#about")} className="hover:text-cyan-400 transition-colors">About Us</a></li>
              <li><a href="#faculty" onClick={(e) => handleScrollTo(e, "#faculty")} className="hover:text-cyan-400 transition-colors">Faculty</a></li>
              <li><a href="#gallery" onClick={(e) => handleScrollTo(e, "#gallery")} className="hover:text-cyan-400 transition-colors">Gallery</a></li>
              <li><a href="#admission" onClick={(e) => handleScrollTo(e, "#admission")} className="hover:text-cyan-400 transition-colors">Admission Process</a></li>
              <li><a href="#contact" onClick={(e) => handleScrollTo(e, "#contact")} className="hover:text-cyan-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-heading font-semibold mb-6">Programs</h4>
            <ul className="space-y-3 text-sm font-subheading">
              <li><a href="#programs" onClick={(e) => handleScrollTo(e, "#programs")} className="hover:text-cyan-400 transition-colors">Matriculation</a></li>
              <li><a href="#programs" onClick={(e) => handleScrollTo(e, "#programs")} className="hover:text-cyan-400 transition-colors">FSc (Pre-Med & Eng)</a></li>
              <li><a href="#programs" onClick={(e) => handleScrollTo(e, "#programs")} className="hover:text-cyan-400 transition-colors">ICS & ICOM</a></li>
              <li><a href="#programs" onClick={(e) => handleScrollTo(e, "#programs")} className="hover:text-cyan-400 transition-colors">Entry Test Preparation</a></li>
              <li><a href="#programs" onClick={(e) => handleScrollTo(e, "#programs")} className="hover:text-cyan-400 transition-colors">Spoken English</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm font-subheading">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-cyan-400 shrink-0 mt-0.5" />
                <a href="https://maps.google.com/?q=Korugh+Choke+Mill+Bypass+Road+Mardan+Pakistan" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors leading-relaxed">
                  Korugh Choke, Mill Bypass Road,<br />Mardan, Pakistan
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-cyan-400 shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+923111309121" className="hover:text-white transition-colors">+92 311 1309121</a>
                  <a href="tel:+923005369121" className="hover:text-white transition-colors">+92 300 5369121</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-cyan-400 shrink-0" />
                <a href="mailto:zawarchemical123@gmail.com" className="hover:text-white transition-colors">zawarchemical123@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-sm font-subheading text-slate-500">
          <p>Copyright © {new Date().getFullYear()} National Coaching Academy, Mardan. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
