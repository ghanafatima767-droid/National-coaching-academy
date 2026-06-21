import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import WhyChooseUs from "@/components/WhyChooseUs";
import Faculty from "@/components/Faculty";
import Reviews from "@/components/Reviews";
import Counters from "@/components/Counters";
import Gallery from "@/components/Gallery";
import Admission from "@/components/Admission";
import ContactForm from "@/components/ContactForm";
import LocationMap from "@/components/LocationMap";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Programs />
        <WhyChooseUs />
        <Faculty />
        <Reviews />
        <Counters />
        <Gallery />
        <Admission />
        <ContactForm />
        <LocationMap />
      </main>
      <Footer />
    </div>
  );
}
