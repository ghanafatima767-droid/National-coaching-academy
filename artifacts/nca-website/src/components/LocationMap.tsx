export default function LocationMap() {
  return (
    <section id="map" className="w-full h-[500px] relative bg-slate-200 dark:bg-slate-800">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13246.09!2d72.0!3d34.19!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d917c0b1234567%3A0xabcdef1234567890!2sMardan%2C+KPK%2C+Pakistan!5e0!3m2!1sen!2s!4v1234567890" 
        width="100%" 
        height="100%" 
        style={{ border: 0 }} 
        allowFullScreen 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
        className="grayscale-[0.3] contrast-[0.9]"
      ></iframe>
      
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-6 py-4 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 w-[90%] max-w-md text-center">
        <h4 className="font-heading font-bold text-slate-900 dark:text-white mb-1">NCA Mardan Campus</h4>
        <p className="text-sm text-slate-600 dark:text-slate-400 font-subheading">Korugh Choke, Mill Bypass Road, Mardan, KPK</p>
      </div>
    </section>
  );
}
