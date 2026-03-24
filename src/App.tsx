import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  MessageSquare, 
  Target, 
  Users, 
  Menu, 
  X,
  ExternalLink,
  Calendar,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Quote
} from "lucide-react";
import { useState, useEffect, FormEvent } from "react";

// --- Types ---
type Section = 'home' | 'services' | 'work' | 'about' | 'contact';

// --- Components ---

const Navbar = ({ activeSection, setActiveSection }: { activeSection: Section, setActiveSection: (s: Section) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string, id: Section }[] = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'Work', id: 'work' },
    { label: 'About', id: 'about' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="text-2xl font-black tracking-tighter cursor-pointer" 
          onClick={() => setActiveSection('home')}
        >
          BRAND<span className="text-blue-600">AID</span>.
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActiveSection(link.id)}
              className={`text-sm font-medium transition-colors hover:text-blue-600 ${activeSection === link.id ? 'text-blue-600' : 'text-zinc-600'}`}
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={() => setActiveSection('contact')}
            className="bg-zinc-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-600 transition-all"
          >
            Free Consultation
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-zinc-100 p-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveSection(link.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-left py-2 text-lg font-medium border-b border-zinc-50"
                >
                  {link.label}
                </button>
              ))}
              <button 
                onClick={() => {
                  setActiveSection('contact');
                  setIsMobileMenuOpen(false);
                }}
                className="bg-blue-600 text-white py-4 rounded-xl font-bold text-center mt-4"
              >
                Free Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onCtaClick }: { onCtaClick: () => void }) => (
  <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <div className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
            Branding Agency
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-[0.9] mb-8 text-balance">
            We Build Brands That <span className="text-blue-600 italic">Win Markets</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-600 mb-10 leading-relaxed max-w-2xl text-balance">
            Strategy, identity, and messaging that turns customers into advocates. We help startups and SMBs scale through high-impact branding.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onCtaClick}
              className="bg-zinc-900 text-white px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all group"
            >
              Start Your Project <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-full text-lg font-bold border border-zinc-200 hover:bg-zinc-50 transition-all">
              See Our Work
            </button>
          </div>
        </motion.div>
      </div>
    </div>
    
    {/* Background Decorative Element */}
    <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10 pointer-events-none">
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-blue-400 rounded-full blur-[120px]" />
    </div>
  </section>
);

const TrustSignals = () => (
  <section className="py-12 border-y border-zinc-100 bg-zinc-50/50">
    <div className="max-w-7xl mx-auto px-6">
      <p className="text-center text-xs font-bold uppercase tracking-widest text-zinc-400 mb-8">
        Trusted by industry leaders
      </p>
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all">
        {['Acme Corp', 'GlobalTech', 'Nexus', 'Vertex', 'Luminary'].map((name) => (
          <span key={name} className="text-xl font-black tracking-tighter text-zinc-800">{name}</span>
        ))}
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
        {[
          { label: 'Brands Built', value: '50+' },
          { label: 'Revenue Growth', value: '40%' },
          { label: 'Recognition', value: '23%' },
          { label: 'Client Retention', value: '98%' },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-3xl md:text-4xl font-black text-blue-600 mb-1">{stat.value}</div>
            <div className="text-xs font-bold uppercase tracking-wider text-zinc-500">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Brand Strategy",
      desc: "Positioning, market analysis, and roadmap for long-term growth.",
      outcome: "Consistent branding increases revenue by 23%."
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: "Visual Identity",
      desc: "Logos, typography, color systems, and comprehensive brand books.",
      outcome: "Instant recognition in crowded markets."
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "Brand Messaging",
      desc: "Voice, tone, and copy that resonates with your ideal audience.",
      outcome: "Turn visitors into loyal advocates."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-balance">Our Expertise</h2>
          <p className="text-xl text-zinc-600 max-w-2xl text-balance">We offer a full suite of branding services designed to elevate your business from generic to iconic.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl border border-zinc-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition-all group"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-zinc-600 mb-6 leading-relaxed">{s.desc}</p>
              <div className="pt-6 border-t border-zinc-50">
                <p className="text-sm font-bold text-blue-600 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> {s.outcome}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Work = () => {
  const cases = [
    {
      title: "Nexus Fintech",
      category: "Rebranding & Strategy",
      image: "https://picsum.photos/seed/fintech/800/600",
      result: "+120% User Growth"
    },
    {
      title: "EcoFlow Energy",
      category: "Visual Identity",
      image: "https://picsum.photos/seed/energy/800/600",
      result: "Market Leader Status"
    },
    {
      title: "Lumina Skincare",
      category: "Full Brand Launch",
      image: "https://picsum.photos/seed/beauty/800/600",
      result: "Sold Out in 48 Hours"
    }
  ];

  return (
    <section className="py-24 bg-zinc-900 text-white rounded-[3rem] mx-4 md:mx-6 my-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Featured Work</h2>
            <p className="text-xl text-zinc-400 max-w-xl">Proven results for brands that refused to settle for average.</p>
          </div>
          <button className="text-blue-400 font-bold flex items-center gap-2 hover:text-blue-300 transition-colors">
            View All Case Studies <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <motion.div 
              key={c.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl mb-6">
                <img 
                  src={c.image} 
                  alt={c.title} 
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <div className="bg-white text-zinc-900 px-4 py-2 rounded-full text-sm font-bold">
                    {c.result}
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-1">{c.title}</h3>
              <p className="text-zinc-400 font-medium">{c.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-8">Why BrandAid?</h2>
          <div className="space-y-6">
            <p className="text-xl text-zinc-600 leading-relaxed text-balance">
              Founded on the belief that branding is more than just a logo—it's the soul of your business. We combine data-driven strategy with world-class creative to build brands that don't just look good, they perform.
            </p>
            <div className="grid grid-cols-1 gap-4">
              {[
                { title: "Data-Driven Creative", desc: "We don't guess. We research, analyze, and then create." },
                { title: "Collaborative Process", desc: "You're the expert in your business; we're the experts in branding." },
                { title: "Results Obsessed", desc: "We measure success by your growth, not just our awards." }
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-4 rounded-2xl bg-zinc-50">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center mt-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900">{item.title}</h4>
                    <p className="text-sm text-zinc-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-[3rem] overflow-hidden">
            <img 
              src="https://picsum.photos/seed/agency/800/800" 
              alt="Our Team" 
              className="object-cover w-full h-full"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-blue-600 text-white p-8 rounded-3xl shadow-2xl max-w-xs hidden md:block">
            <Quote className="w-8 h-8 mb-4 opacity-50" />
            <p className="font-medium italic mb-4">"BrandAid transformed our identity. We saw a 40% increase in qualified leads within the first quarter."</p>
            <div className="font-bold">— Sarah Jenkins, CEO of Nexus</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Ready to Win?</h2>
            <p className="text-xl text-zinc-600 mb-10">Book a free strategy call or send us a message to start your brand transformation.</p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-zinc-400">Email Us</div>
                  <div className="font-bold">hello@brand-aid.pro</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Phone className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-zinc-400">Call Us</div>
                  <div className="font-bold">+1 (555) 012-3456</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-zinc-400">Direct Booking</div>
                  <button className="font-bold text-blue-600 underline">Schedule on Calendly</button>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-white rounded-3xl border border-zinc-100 shadow-sm">
              <p className="text-sm font-medium text-zinc-600 italic">"We respond to all inquiries within 24 hours. No obligations, just a conversation about your goals."</p>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-zinc-200/50 border border-zinc-100">
            {formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Received!</h3>
                <p className="text-zinc-600">We'll be in touch within 24 hours.</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="mt-8 text-blue-600 font-bold"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-zinc-500">Name</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-100 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-zinc-500">Email</label>
                    <input required type="email" className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-100 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all" placeholder="john@company.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-zinc-500">Project Type</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-100 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all">
                    <option>Full Rebranding</option>
                    <option>Visual Identity Only</option>
                    <option>Brand Strategy</option>
                    <option>Messaging & Copy</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-zinc-500">Message</label>
                  <textarea required rows={4} className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-100 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all" placeholder="Tell us about your project..."></textarea>
                </div>
                <button 
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 disabled:bg-zinc-400 transition-all shadow-lg shadow-blue-600/20"
                >
                  {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-zinc-900 text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2">
          <div className="text-3xl font-black tracking-tighter mb-6">BRAND<span className="text-blue-500">AID</span>.</div>
          <p className="text-zinc-400 max-w-sm mb-8">
            We build brands that win markets. Strategy, identity, and messaging for the next generation of industry leaders.
          </p>
          <div className="flex gap-4">
            {['Twitter', 'LinkedIn', 'Instagram'].map(social => (
              <a key={social} href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <ExternalLink className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-zinc-400">
            <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Our Work</a></li>
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Legal</h4>
          <ul className="space-y-4 text-zinc-400">
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="pt-10 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
        <p>© 2026 BrandAid Agency. All rights reserved.</p>
        <p>Made with precision by BrandAid.</p>
      </div>
    </div>
  </footer>
);

const ExitIntentPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !localStorage.getItem('exit-popup-dismissed')) {
        setShow(true);
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[2.5rem] p-10 max-w-lg relative overflow-hidden"
      >
        <button 
          onClick={() => {
            setShow(false);
            localStorage.setItem('exit-popup-dismissed', 'true');
          }}
          className="absolute top-6 right-6 text-zinc-400 hover:text-zinc-900"
        >
          <X />
        </button>
        <div className="relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4">
            Free Resource
          </span>
          <h3 className="text-3xl font-black tracking-tight mb-4 text-balance">Wait! Get Our Brand Audit Checklist</h3>
          <p className="text-zinc-600 mb-8 text-balance">Download our free framework used to audit 50+ high-growth brands. Start improving your brand today.</p>
          <div className="flex flex-col gap-3">
            <input type="email" placeholder="Enter your email" className="px-6 py-4 rounded-2xl bg-zinc-50 border border-zinc-100 outline-none focus:ring-2 focus:ring-blue-100" />
            <button className="bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-600/20">Send Me The Checklist</button>
          </div>
        </div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-50 rounded-full -z-10" />
      </motion.div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');

  // Scroll to section logic
  useEffect(() => {
    const el = document.getElementById(activeSection);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeSection]);

  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-900">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main>
        <div id="home">
          <Hero onCtaClick={() => setActiveSection('contact')} />
          <TrustSignals />
        </div>
        
        <div id="services">
          <Services />
        </div>
        
        <div id="work">
          <Work />
        </div>
        
        <div id="about">
          <About />
        </div>
        
        <div id="contact">
          <Contact />
        </div>
      </main>

      <Footer />
      <ExitIntentPopup />
    </div>
  );
}
