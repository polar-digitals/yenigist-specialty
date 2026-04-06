'use client';

import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, MapPin, Phone, Star, CheckCircle2, ChevronRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Page() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen flex flex-col">
      {/* HEADER */}
      <header className="border-b border-gray-200/60 bg-transparent">
        <nav className="flex items-center justify-between py-3 px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto">
          <div className="flex items-center gap-2 md:gap-3">
            <img src="/Yenigist logo.svg" alt="Yenigist Specialty" className="h-6 md:h-8 object-contain" onError={(e) => {
              e.currentTarget.style.display = 'none';
            }} />
            <span className="font-serif text-lg md:text-xl font-bold text-[#002244] tracking-tight">
              YENIGIST <span className="text-[#00B050]">SPECIALTY</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 font-medium text-sm text-gray-600 tracking-wide">
            <Link href="#about" className="hover:text-[#00B050] transition-colors">About</Link>
            <Link href="#services" className="hover:text-[#00B050] transition-colors">Services</Link>
            <Link href="#transformations" className="hover:text-[#00B050] transition-colors">Transformations</Link>
            <Link href="#contact" className="hover:text-[#00B050] transition-colors">Testimonials</Link>
          </div>
          <Link href="/booking" className="hidden md:inline-flex items-center justify-center px-5 py-2.5 bg-[#002244] text-white text-xs md:text-sm font-medium rounded-full hover:bg-[#00B050] transition-colors duration-300">
            Book Appointment
          </Link>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-1.5 text-[#002244]"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white flex flex-col p-6 md:hidden"
          >
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-3">
                <img src="/Yenigist logo.svg" alt="Yenigist Specialty" className="h-8 object-contain" onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }} />
                <span className="font-serif text-lg font-bold text-[#002244] tracking-tight">
                  YENIGIST <span className="text-[#00B050]">SPECIALTY</span>
                </span>
              </div>
              <button 
                className="p-2 text-[#002244]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex flex-col gap-6 text-xl font-serif text-[#002244]">
              <Link href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
              <Link href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
              <Link href="#transformations" onClick={() => setIsMobileMenuOpen(false)}>Transformations</Link>
              <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Testimonials</Link>
            </div>
            
            <div className="mt-auto pb-8">
              <Link 
                href="/booking" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center w-full py-4 bg-[#002244] text-white text-lg font-medium rounded-full"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative flex-1 flex flex-col py-8 md:py-12 px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto w-full">
        <div className="flex-1 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 flex flex-col items-start justify-center"
          >
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#002244] mb-4 leading-[1.1]">
              The Art of a <br />
              <span className="italic text-[#00B050]">Perfect Smile.</span>
            </h1>
            <p className="text-base md:text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
              Experience world-class dental care in a calm, luxurious environment. We combine advanced technology with elegant design to give you the smile you deserve.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto mb-8">
              <Link href="/booking" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#002244] text-white text-sm whitespace-nowrap font-medium rounded-full hover:bg-[#00B050] transition-colors duration-300">
                Book Your Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="#transformations" className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 bg-transparent text-[#002244] text-sm whitespace-nowrap font-medium rounded-full hover:bg-gray-200/50 transition-colors duration-300 border border-gray-300">
                View Smile Transformations
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#ECF1F5] bg-gray-200 flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full bg-gray-300"></div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-[#002244] text-[#002244]" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 font-medium">Trusted by 2,000+ families</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="flex-1 w-full relative"
          >
            <div className="relative w-full h-[350px] lg:h-[450px] rounded-[2rem] overflow-hidden shadow-2xl shadow-gray-200/50 border border-gray-100 bg-gray-200">
              <img src="/hero.png" alt="Hero" className="w-full h-full object-cover" onError={(e) => {
                if (e.currentTarget.src.includes('hero.png')) {
                  e.currentTarget.src = '/hero.jpg';
                } else {
                  e.currentTarget.src = 'https://picsum.photos/seed/dental/800/600';
                }
              }} />
              
              {/* Floating Card */}
              <div className="absolute top-6 right-6 md:top-8 md:right-8 bg-white p-4 md:p-5 rounded-2xl shadow-xl max-w-[260px] flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#ECF1F5] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-[#00B050]" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-[#002244] mb-1">Complete Care</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Orthodontics, Implants & Cosmetic Dentistry all in one place.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-16 lg:py-20 px-6 md:px-12 lg:px-24 bg-[#002244]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image Side */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative h-[350px] md:h-[450px] rounded-2xl shadow-2xl"
            >
              <img 
                src="/About.png" 
                alt="About Yenigist Specialty Dental Clinic" 
                className="w-full h-full object-cover rounded-2xl"
              />
              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 bg-white rounded-xl p-4 shadow-xl flex items-center gap-4">
                <div className="flex -space-x-3">
                  <img src="https://i.pravatar.cc/100?img=1" alt="Patient" className="w-10 h-10 rounded-full border-2 border-white" />
                  <img src="https://i.pravatar.cc/100?img=5" alt="Patient" className="w-10 h-10 rounded-full border-2 border-white" />
                  <img src="https://i.pravatar.cc/100?img=9" alt="Patient" className="w-10 h-10 rounded-full border-2 border-white" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#00B050] flex items-center justify-center text-white text-xs font-bold">
                    500+
                  </div>
                </div>
                <div className="text-sm font-medium text-[#002244] leading-tight">
                  Happy<br/>Patients
                </div>
              </div>
            </motion.div>

            {/* Text Side */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="text-left"
            >
              <div className="mb-8">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-white uppercase tracking-wide">
                  Excellence in Every Detail
                </h2>
                <div className="h-1 w-24 bg-[#00B050] mt-4"></div>
              </div>
              
              <div className="space-y-4 text-base text-gray-300 leading-relaxed mb-8">
                <p>
                  Yenigist specialty dental clinic is a quality-based clinic which provides you with comprehensive care and treatment, with a calm and clean environment that makes it less anxious to be treated at.
                </p>
                <p>
                  It is our responsibility to make sure our patients feel comfortable and more relaxed. Our clinic has qualified dentists with proper licenses and certifications to perform consultations and treatments.
                </p>
                <p>
                  Furthermore, we provide you with brief explanations about various treatment options and flexible payment options.
                </p>
              </div>

              <a href="#contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#00B050] text-white font-medium rounded-full hover:bg-white hover:text-[#002244] transition-colors duration-300">
                Read more
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 md:mb-24">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#002244] mb-6">
              Our Expertise
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Comprehensive dental solutions tailored to your unique needs, delivered with precision and care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            {[
              { title: "Cosmetic Dentistry", desc: "Veneers, whitening, and complete smile makeovers designed to enhance your natural beauty." },
              { title: "Implantology", desc: "Permanent, natural-looking tooth replacements using the latest surgical techniques." },
              { title: "Orthodontics", desc: "Clear aligners and modern braces for perfectly straight teeth and optimal bite alignment." },
              { title: "Endodontics", desc: "Advanced root canal therapies focused on saving your natural teeth with minimal discomfort." },
              { title: "Periodontics", desc: "Specialized care for your gums and the supporting structures of your teeth." },
              { title: "Preventive Care", desc: "Comprehensive exams, cleanings, and education to maintain your oral health for life." }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-[#ECF1F5] flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-6 h-6 text-[#00B050]" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#002244] mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSFORMATIONS & CASE STUDIES */}
      <section id="transformations" className="py-24 px-6 md:px-12 lg:px-24 bg-[#002244] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Life-Changing Results
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              See the difference our specialized care can make. Real stories, real transformations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
            {/* Before/After Case Study 1 */}
            <div className="space-y-6">
              <div className="aspect-video bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center relative overflow-hidden group shadow-xl">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 border-r-2 border-white/20 relative overflow-hidden bg-black/20">
                    <img src="/Before 1.PNG" alt="Before treatment" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute bottom-4 left-0 w-full flex justify-center z-10">
                      <span className="bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-white/90">Before</span>
                    </div>
                  </div>
                  <div className="w-1/2 relative overflow-hidden bg-black/20">
                    <img src="/After 1.PNG" alt="After treatment" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute bottom-4 left-0 w-full flex justify-center z-10">
                      <span className="bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-[#00B050]">After</span>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Case Study: Ceramic Veneers</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  A comprehensive restoration involving 8 upper ceramic veneers to correct discoloration and minor misalignment, resulting in a bright, natural-looking smile.
                </p>
              </div>
            </div>

            {/* Before/After Case Study 2 */}
            <div className="space-y-6">
              <div className="aspect-video bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center relative overflow-hidden group shadow-xl">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 border-r-2 border-white/20 relative overflow-hidden bg-black/20">
                    <img src="/Before 2.PNG" alt="Before treatment" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute bottom-4 left-0 w-full flex justify-center z-10">
                      <span className="bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-white/90">Before</span>
                    </div>
                  </div>
                  <div className="w-1/2 relative overflow-hidden bg-black/20">
                    <img src="/After 2.PNG" alt="After treatment" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute bottom-4 left-0 w-full flex justify-center z-10">
                      <span className="bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-[#00B050]">After</span>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Case Study: Dental Implants</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Restoration of missing lower teeth using state-of-the-art titanium implants and custom-milled crowns, restoring full function and aesthetics.
                </p>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: "The level of professionalism and care is unmatched. They completely transformed my smile and my confidence.", author: "Sarah M." },
              { quote: "A truly painless experience in a beautiful, calming environment. I highly recommend Yenigist Specialty.", author: "David K." },
              { quote: "From the consultation to the final result, everything was explained clearly and executed perfectly.", author: "Elena R." }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white/5 p-8 rounded-2xl border border-white/10">
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-[#00B050] text-[#00B050]" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-6 leading-relaxed">&quot;{testimonial.quote}&quot;</p>
                <p className="font-medium text-white">— {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-5xl mx-auto bg-[#ECF1F5] rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col md:flex-row">
          <div className="flex-1 p-12 lg:p-16 flex flex-col justify-center">
            <h2 className="font-serif text-4xl font-bold text-[#002244] mb-4">
              Ready for a Consultation?
            </h2>
            <p className="text-gray-600 mb-10">
              Reach out to us to schedule your appointment. Our team is ready to provide you with exceptional care.
            </p>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5 text-[#00B050]" />
                </div>
                <div>
                  <p className="font-bold text-[#002244] mb-1">Visit Us</p>
                  <p className="text-gray-600">Kazanchis<br />Addis Ababa, Ethiopia</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-5 h-5 text-[#00B050]" />
                </div>
                <div>
                  <p className="font-bold text-[#002244] mb-1">Call Us</p>
                  <p className="text-gray-600">+251 93 821 8888</p>
                </div>
              </div>
            </div>

            <button className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#002244] text-white font-medium rounded-full hover:bg-[#00B050] transition-colors duration-300 w-full sm:w-auto">
              Call Now to Book
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex-1 bg-gray-200 min-h-[300px] md:min-h-full relative flex items-center justify-center overflow-hidden">
            <iframe 
              src="https://maps.google.com/maps?q=Yenigist+Speciality+Dental+Clinic&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Yenigist Speciality Dental Clinic Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 text-center border-t border-gray-200 bg-white flex flex-col items-center justify-center gap-4">
        <div className="flex items-center gap-3">
          <img src="/Yenigist logo.svg" alt="Yenigist Specialty" className="h-8 object-contain" onError={(e) => {
            e.currentTarget.style.display = 'none';
          }} />
          <span className="font-serif text-xl font-bold text-[#002244] tracking-tight">
            YENIGIST <span className="text-[#00B050]">SPECIALTY</span>
          </span>
        </div>
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Yenigist Specialty. All rights reserved. | <Link href="/admin" className="text-[#002244] hover:text-[#00B050] transition-colors">Staff Login</Link>
        </p>
      </footer>
    </main>
  );
}
