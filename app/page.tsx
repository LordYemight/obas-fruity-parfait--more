'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Menu, X, Instagram, Phone, Mail, MapPin, 
  ArrowRight, Sparkles, Leaf, Star, XCircle, 
  GlassWater, Apple, CalendarCheck, ImageOff 
} from 'lucide-react';

// --- SafeImage Component ---
interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
}

function SafeImage({ src, alt, fill, width, height, className, priority }: SafeImageProps) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-zinc-900 border border-white/10 ${className}`}>
        <ImageOff size={32} className="text-white/10" />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      className={className}
      priority={priority}
      onError={() => setError(true)}
    />
  );
}

// --- Data ---
const BRAND = {
  name: "Oba's Fruity Parfait & More",
  tagline: "Great Refreshing Taste.",
  description: "Crafting the most delicious and wholesome natural health drinks and parfaits, made with 100% natural ingredients. No sugar, no preservatives, just pure refreshment.",
  whatsapp: "2348012345678",
  instagram: "oba_fruityparfait_and_more",
  email: "orders@obasfruityparfait.com",
  address: "Egbeda, Lagos State, Nigeria"
};

const PRODUCTS = [
  { name: "Signature Yummy Parfait", price: "₦2,500", desc: "Layers of fresh seasonal fruits, Greek yogurt, and homemade granola.", img: "https://picsum.photos/seed/food2/800/600" },
  { name: "Fruity Zobo", price: "₦1,000", desc: "Hibiscus drink infused with tropical fruits. Zero added sugar.", img: "https://picsum.photos/seed/food3/800/600" },
  { name: "Tigernut Milk", price: "₦1,500", desc: "Rich, creamy, cold-pressed tiger nut milk. Natural energy booster.", img: "https://picsum.photos/seed/food4/800/600" },
  { name: "Event Catering Platter", price: "P.O.A", desc: "Customizable platters featuring mini parfaits for your gathering.", img: "https://picsum.photos/seed/food5/800/600" }
];

const FEATURES = [
  { title: "No Added Sugar", desc: "We sweeten naturally with fruits. Health is our top priority.", icon: GlassWater },
  { title: "100% Natural", desc: "Only fresh, locally sourced fruits. No artificial anything.", icon: Apple },
  { title: "Freshly Daily", desc: "Ensuring maximum nutritional value in every single order.", icon: CalendarCheck }
];

const STATS = [
  { number: '100%', label: 'Natural Ingredients', icon: Leaf },
  { number: '0%', label: 'Added Sugar', icon: XCircle },
  { number: '5+', label: 'Years of Service', icon: Star }
];

// --- Hooks ---
const useScrollReveal = () => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, isVisible };
};

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const HeroReveal = useScrollReveal();
  const FeatureReveal = useScrollReveal();
  const MenuReveal = useScrollReveal();
  const AboutReveal = useScrollReveal();
  const ContactReveal = useScrollReveal();

  const handleForm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSuccess(true);
  };

  return (
    <main className="relative">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="font-heading text-xl font-black tracking-tight flex items-center gap-1">
            <span className="text-primary">{BRAND.name.split(' ')[0]}</span>
            <span className="text-white">{" "}{BRAND.name.split(' ').slice(1).join(' ')}</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {['Menu', 'About', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium text-white/70 hover:text-white transition-colors">{link}</a>
            ))}
            <a href="#contact" className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 active:scale-95">
              Order Now
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="relative w-[75%] max-w-sm bg-zinc-950 h-full p-8 shadow-2xl animate-slideIn flex flex-col">
            <button className="self-end text-white/50 hover:text-white mb-12" onClick={() => setMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className="flex flex-col gap-6">
              {['Menu', 'About', 'Contact'].map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-2xl font-heading font-bold" onClick={() => setMenuOpen(false)}>{link}</a>
              ))}
            </div>
            <div className="mt-auto space-y-4">
               <a href={`https://wa.me/${BRAND.whatsapp}`} className="flex items-center gap-3 text-white/60">
                 <Phone size={18} className="text-primary" /> {BRAND.whatsapp}
               </a>
               <div className="flex gap-4">
                 <a href={`https://instagram.com/${BRAND.instagram}`} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-primary hover:text-white transition-all">
                   <Instagram size={20} />
                 </a>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section 
        id="home"
        ref={HeroReveal.ref}
        className="min-h-screen grid md:grid-cols-2 items-center bg-black overflow-hidden pt-20"
      >
        <div className={`px-8 md:px-16 py-12 transition-all duration-1000 ${HeroReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
          <h1 className="font-heading text-5xl md:text-8xl font-black text-white leading-[1.1] tracking-tighter">
            Naturally Good. <span className="text-secondary">Simply</span> Delicious.
          </h1>
          <p className="text-white/50 mt-8 text-xl max-w-md leading-relaxed">
            Experience the taste of pure health with Oba's signature Parfaits and No-Sugar Drinks.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a href="#contact" className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:brightness-110 transition-all flex items-center justify-center gap-2">
              Order via WhatsApp <ArrowRight size={20} />
            </a>
            <a href="#menu" className="border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/5 transition-all text-center">
              See Menu
            </a>
          </div>
        </div>
        <div className="relative h-full min-h-[500px] hidden md:block">
          <SafeImage 
            src="https://picsum.photos/seed/food0/900/1200" 
            alt="Delicious Parfait" 
            fill 
            className="object-cover" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
        </div>
      </section>

      {/* Features - Grid */}
      <section 
        id="features"
        ref={FeatureReveal.ref}
        className="py-24 px-6 bg-[#0c0c0c]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-black">Our Health Promise</h2>
            <p className="text-white/50 mt-4 max-w-2xl mx-auto">Why Choose Oba's? Focus on Purity and Taste.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((f, i) => (
              <div 
                key={i} 
                className={`p-10 rounded-3xl bg-white/5 border border-white/10 transition-all duration-700 hover:border-primary/50 group ${FeatureReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <f.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
                <p className="text-white/50 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Split */}
      <section id="about" ref={AboutReveal.ref} className="py-24 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className={`relative aspect-square rounded-3xl overflow-hidden ${AboutReveal.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'} transition-all duration-1000`}>
            <SafeImage src="https://picsum.photos/seed/food1/800/800" alt="Fresh ingredients" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
          </div>
          <div className={`transition-all duration-1000 ${AboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-8 leading-tight">Health First Philosophy</h2>
            <p className="text-white/60 text-lg leading-relaxed mb-10">
              At Oba's Fruity Parfait, we believe indulgence shouldn't compromise wellness. Our kitchen is a place where vibrant, fresh Nigerian produce meets modern health standards. Quality wey go loud — we are dedicated to providing guilt-free pleasures for the whole family.
            </p>
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-10">
              {STATS.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="flex justify-center mb-2">
                    <s.icon className="text-secondary" size={24} />
                  </div>
                  <div className="text-3xl font-black text-white">{s.number}</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Menu / Products - Grid */}
      <section id="menu" ref={MenuReveal.ref} className="py-24 px-6 bg-[#0c0c0c]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-black">Natural Menu</h2>
              <p className="text-white/50 mt-4">Refreshing treats made daily.</p>
            </div>
            <div className="h-px flex-1 bg-white/10 mx-8 hidden md:block" />
            <span className="text-accent font-mono text-sm tracking-widest uppercase">Lagos, Nigeria</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((p, i) => (
              <div 
                key={i} 
                className={`group bg-white/5 border border-white/5 rounded-3xl overflow-hidden hover:bg-white/[0.08] transition-all duration-500 ${MenuReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <SafeImage src={p.img} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-primary/90 text-white px-3 py-1 rounded-full text-xs font-bold">{p.price}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{p.name}</h3>
                  <p className="text-white/50 text-sm line-clamp-2 leading-relaxed mb-6">{p.desc}</p>
                  <a href="#contact" className="w-full py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-primary hover:border-primary text-white text-center text-sm font-bold transition-all block">
                    Order Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catering Section - Pull Quote style */}
      <section className="py-24 px-8 text-center bg-primary/5 border-y border-primary/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <SafeImage src="https://picsum.photos/seed/food10/1200/400" alt="Catering" fill className="object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <Sparkles className="text-primary mx-auto mb-6" size={40} />
          <h2 className="text-3xl md:text-5xl font-heading font-black text-white leading-tight mb-8">
            Make your next party a healthy hit! We offer tailored parfait and drink bars for Lagos events.
          </h2>
          <a href="#contact" className="inline-block bg-white text-black px-10 py-4 rounded-full font-black text-lg hover:bg-primary hover:text-white transition-all scale-100 hover:scale-105">
            INQUIRE ABOUT CATERING
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" ref={ContactReveal.ref} className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className={`transition-all duration-1000 ${ContactReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <h2 className="text-4xl md:text-6xl font-heading font-black mb-8">Get Your Refreshment Delivered</h2>
              <p className="text-white/50 text-lg mb-12">Whether it's a single parfait or a bulk order for your office, we've got you covered with fresh delivery across Lagos.</p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-primary">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">WhatsApp / Call</h4>
                    <a href={`https://wa.me/${BRAND.whatsapp}`} className="text-white/50 hover:text-primary transition-colors">{BRAND.whatsapp}</a>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-secondary">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Location</h4>
                    <p className="text-white/50">{BRAND.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-accent">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Email</h4>
                    <a href={`mailto:${BRAND.email}`} className="text-white/50 hover:text-accent transition-colors">{BRAND.email}</a>
                  </div>
                </div>
              </div>
            </div>

            <div className={`relative transition-all duration-1000 delay-200 ${ContactReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              {!formSuccess ? (
                <form onSubmit={handleForm} className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-sm">
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Name</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">WhatsApp Number</label>
                      <input required type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="080..." />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Your Order / Inquiry</label>
                    <textarea required rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="What would you like to order today?"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:brightness-110 transition-all flex items-center justify-center gap-2">
                    Send Order Message
                  </button>
                </form>
              ) : (
                <div className="bg-white/5 border border-white/10 p-10 rounded-3xl text-center h-full flex flex-col justify-center items-center animate-scaleIn">
                  <div className="w-20 h-20 bg-secondary/20 text-secondary rounded-full flex items-center justify-center mb-6">
                    <Sparkles size={40} />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                  <p className="text-white/50">Oya, we've received your inquiry. We'll reply you on WhatsApp sharp sharp.</p>
                  <button onClick={() => setFormSuccess(false)} className="mt-8 text-white underline font-bold">Send another message</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-[#080808] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <a href="#home" className="font-heading text-2xl font-black tracking-tight mb-6 block">
                <span className="text-primary">{BRAND.name.split(' ')[0]}</span>
                <span className="text-white">{" "}{BRAND.name.split(' ').slice(1).join(' ')}</span>
              </a>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                Crafting wholesome natural treats for a healthier you. No additives, no preservatives, just pure fruity goodness.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white">Explore</h4>
              <div className="flex flex-col gap-3">
                {['Home', 'Menu', 'About', 'Contact'].map(link => (
                  <a key={link} href={`#${link.toLowerCase()}`} className="text-white/40 hover:text-primary transition-colors text-sm">{link}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white">Connect</h4>
              <div className="flex flex-col gap-3">
                <a href={`https://instagram.com/${BRAND.instagram}`} className="text-white/40 hover:text-primary transition-colors text-sm flex items-center gap-2">
                  <Instagram size={16} /> Instagram
                </a>
                <a href={`https://wa.me/${BRAND.whatsapp}`} className="text-white/40 hover:text-primary transition-colors text-sm flex items-center gap-2">
                  <Phone size={16} /> WhatsApp
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white">Find Us</h4>
              <p className="text-white/40 text-sm leading-relaxed italic">
                {BRAND.address}
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/20 text-xs">
              © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            </p>
            <div className="flex gap-8">
               <span className="text-white/10 text-[10px] tracking-widest uppercase font-mono">Lagos Handcrafted</span>
               <span className="text-white/10 text-[10px] tracking-widest uppercase font-mono">Sharp Delivery</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}