/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  CheckCircle2, 
  Star, 
  ChevronDown, 
  ChevronUp, 
  ShoppingBag, 
  ShieldCheck, 
  Users, 
  Sparkles,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <div className={`text-2xl font-bold tracking-tighter ${isScrolled ? 'text-[#0A1F44]' : 'text-[#0A1F44]'}`}>
          FLAY <span className="font-light">SKINCARE</span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          <a href="#problem" className="text-[#0A1F44] hover:opacity-70 transition-opacity">Why Us</a>
          <a href="#products" className="text-[#0A1F44] hover:opacity-70 transition-opacity">Products</a>
          <a href="#how-it-works" className="text-[#0A1F44] hover:opacity-70 transition-opacity">How to Use</a>
          <a href="#testimonials" className="text-[#0A1F44] hover:opacity-70 transition-opacity">Reviews</a>
          <button className="bg-[#0A1F44] text-white px-6 py-2 rounded-full font-medium hover:bg-opacity-90 transition-all">
            Order Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-[#0A1F44]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-4 space-y-4">
              <a href="#problem" className="text-[#0A1F44] font-medium" onClick={() => setIsMenuOpen(false)}>Why Us</a>
              <a href="#products" className="text-[#0A1F44] font-medium" onClick={() => setIsMenuOpen(false)}>Products</a>
              <a href="#how-it-works" className="text-[#0A1F44] font-medium" onClick={() => setIsMenuOpen(false)}>How to Use</a>
              <a href="#testimonials" className="text-[#0A1F44] font-medium" onClick={() => setIsMenuOpen(false)}>Reviews</a>
              <button className="bg-[#0A1F44] text-white w-full py-3 rounded-xl font-bold">
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-[#FDFBF7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <div className="inline-flex items-center space-x-2 bg-[#E8E1D5] px-3 py-1 rounded-full text-[#0A1F44] text-xs font-bold mb-6 uppercase tracking-wider">
            <Sparkles size={14} />
            <span>Nigerian's #1 Glow Secret</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-[#0A1F44] leading-tight mb-6">
            Get Your Smooth, <br />
            <span className="text-[#8B7355]">Glowing Skin</span> Back
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-lg">
            Stop hiding your face. Say goodbye to pimples, dark spots, and dull skin with our dermatologist-inspired formula made for Nigerian skin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#0A1F44] text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center space-x-2 hover:scale-105 transition-transform shadow-lg">
              <ShoppingBag size={20} />
              <span>Order Now</span>
            </button>
            <button className="bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center space-x-2 hover:scale-105 transition-transform shadow-lg">
              <MessageCircle size={20} />
              <span>Chat on WhatsApp</span>
            </button>
          </div>
          <div className="mt-8 flex items-center space-x-2 text-sm text-gray-500">
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <img key={i} src={`https://picsum.photos/seed/user${i}/100/100`} className="w-8 h-8 rounded-full border-2 border-white" referrerPolicy="no-referrer" alt="User" />
              ))}
            </div>
            <span>Trusted by 10,000+ Nigerians</span>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=800&h=1000&q=80" 
              alt="Glowing Nigerian Woman" 
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#E8E1D5] rounded-full filter blur-3xl opacity-50 -z-0"></div>
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-[#0A1F44] rounded-full filter blur-3xl opacity-10 -z-0"></div>
        </motion.div>
      </div>
    </section>
  );
};

const TrustBadges = () => {
  const badges = [
    { icon: <Users className="text-[#0A1F44]" />, title: "1,000+ Happy Nigerians", desc: "Real results from real people" },
    { icon: <ShieldCheck className="text-[#0A1F44]" />, title: "Dermatologist Inspired", desc: "Safe and effective formula" },
    { icon: <CheckCircle2 className="text-[#0A1F44]" />, title: "Safe for All Skin Types", desc: "Oily, dry, or sensitive skin" },
    { icon: <Sparkles className="text-[#0A1F44]" />, title: "Visible Results in Days", desc: "Fast-acting ingredients" },
  ];

  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {badges.map((badge, idx) => (
            <div key={idx} className="flex flex-col items-center text-center space-y-2">
              <div className="p-3 bg-[#FDFBF7] rounded-full mb-2">
                {badge.icon}
              </div>
              <h3 className="font-bold text-[#0A1F44] text-sm md:text-base">{badge.title}</h3>
              <p className="text-xs text-gray-500 hidden md:block">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProblemSection = () => {
  return (
    <section id="problem" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-8">
          Are you tired of hiding your face?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-red-50 border border-red-100">
            <div className="text-red-500 font-bold text-xl mb-2">Pimples & Acne</div>
            <p className="text-gray-600">You wake up with new breakouts every morning and it's killing your confidence.</p>
          </div>
          <div className="p-6 rounded-2xl bg-orange-50 border border-orange-100">
            <div className="text-orange-500 font-bold text-xl mb-2">Dark Spots</div>
            <p className="text-gray-600">Those stubborn marks from old pimples just refuse to go away, no matter what you try.</p>
          </div>
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
            <div className="text-gray-500 font-bold text-xl mb-2">Dull & Oily Skin</div>
            <p className="text-gray-600">Your face looks tired and oily just 1 hour after washing it. You want that fresh glow.</p>
          </div>
        </div>
        <p className="mt-12 text-xl text-[#0A1F44] font-medium italic">
          "We know how it feels to avoid mirrors and cameras because of your skin. You deserve better."
        </p>
      </div>
    </section>
  );
};

const SolutionSection = () => {
  return (
    <section className="py-20 bg-[#0A1F44] text-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <img 
            src="https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=800&h=800&q=80" 
            alt="FLAY Skincare Radiant Nigerian Woman" 
            className="rounded-3xl shadow-2xl object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="order-1 md:order-2">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
            Introducing FLAY Skincare: <br />
            <span className="text-[#E8E1D5]">The Glow You Deserve</span>
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            We didn't just make another cream. We created a solution specifically for the Nigerian environment—heat, dust, and humidity.
          </p>
          <ul className="space-y-6">
            {[
              "Clears stubborn pimples from the root",
              "Fades dark spots and hyperpigmentation",
              "Balances oily skin for a matte, fresh look",
              "Deeply hydrates for that natural 'Glass Skin' glow"
            ].map((item, i) => (
              <li key={i} className="flex items-start space-x-4">
                <div className="mt-1 bg-[#E8E1D5] p-1 rounded-full">
                  <CheckCircle2 size={18} className="text-[#0A1F44]" />
                </div>
                <span className="text-lg font-medium">{item}</span>
              </li>
            ))}
          </ul>
          <button className="mt-12 bg-[#E8E1D5] text-[#0A1F44] px-10 py-4 rounded-full font-bold text-xl hover:scale-105 transition-transform">
            I Want This Glow!
          </button>
        </div>
      </div>
    </section>
  );
};

const ProductShowcase = () => {
  const products = [
    { 
      name: "Glow Bright Cleanser", 
      price: "₦105,000", 
      desc: "Deeply cleanses without drying your skin.",
      img: "https://images.unsplash.com/photo-1594465919760-441fe5908ab0?auto=format&fit=crop&w=500&h=500&q=80",
      tag: "Best Seller"
    },
    { 
      name: "Dark Spot Corrector", 
      price: "₦150,000", 
      desc: "Fades stubborn marks in 14 days.",
      img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&h=500&q=80",
      tag: "Fast Selling"
    },
    { 
      name: "Hydra-Glow Moisturizer", 
      price: "₦125,000", 
      desc: "24-hour hydration for a fresh look.",
      img: "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=500&h=500&q=80",
      tag: "New Arrival"
    },
  ];

  return (
    <section id="products" className="py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">Our Best Sellers</h2>
          <p className="text-gray-600">Simple products that actually work for you.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-[#0A1F44] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  {product.tag}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-2">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-4 flex-grow">{product.desc}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-bold text-[#0A1F44]">{product.price}</span>
                  <button className="bg-[#0A1F44] text-white p-3 rounded-full hover:bg-opacity-90 transition-all">
                    <ShoppingBag size={20} />
                  </button>
                </div>
                <button className="mt-6 w-full border-2 border-[#0A1F44] text-[#0A1F44] py-3 rounded-xl font-bold hover:bg-[#0A1F44] hover:text-white transition-all">
                  Order Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <button className="bg-[#25D366] text-white px-10 py-4 rounded-full font-bold text-xl inline-flex items-center space-x-3 shadow-xl hover:scale-105 transition-transform">
            <MessageCircle size={24} />
            <span>Order Full Set on WhatsApp</span>
          </button>
          <p className="mt-4 text-sm text-red-500 font-bold animate-pulse uppercase tracking-widest">
            Limited Stock Available!
          </p>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { number: "01", title: "Cleanse", desc: "Wash your face morning and night with our Glow Cleanser." },
    { number: "02", title: "Treat", desc: "Apply 2-3 drops of Dark Spot Corrector to affected areas." },
    { number: "03", title: "Protect", desc: "Seal it in with our Hydra-Glow Moisturizer for all-day glow." },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">Simple 3-Step Routine</h2>
          <p className="text-gray-600">Consistency is the key to glowing skin.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="relative p-8 rounded-3xl bg-[#FDFBF7] border border-gray-100">
              <div className="text-6xl font-black text-[#0A1F44] opacity-5 absolute top-4 right-8">
                {step.number}
              </div>
              <div className="w-12 h-12 bg-[#0A1F44] text-white rounded-full flex items-center justify-center font-bold text-xl mb-6">
                {idx + 1}
              </div>
              <h3 className="text-2xl font-bold text-[#0A1F44] mb-4">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BeforeAfter = () => {
  return (
    <section className="py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">Real Transformations</h2>
          <p className="text-gray-600">See what happens in just 21 days of using FLAY.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-4 rounded-3xl shadow-lg">
            <div className="grid grid-cols-2 gap-2 overflow-hidden rounded-2xl">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?auto=format&fit=crop&w=400&h=500&q=80" alt="Before" className="w-full h-full object-cover grayscale opacity-80" referrerPolicy="no-referrer" />
                <div className="absolute bottom-4 left-4 bg-black/50 text-white text-xs px-2 py-1 rounded">BEFORE</div>
              </div>
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=400&h=500&q=80" alt="After" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute bottom-4 left-4 bg-[#25D366] text-white text-xs px-2 py-1 rounded">AFTER (Day 21)</div>
              </div>
            </div>
            <div className="mt-4 p-4">
              <p className="text-[#0A1F44] font-medium italic">"My pimples used to be so painful. Now my skin is smooth and I don't even use foundation anymore!"</p>
              <p className="mt-2 text-sm font-bold text-gray-500">— Amaka from Lagos</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-3xl shadow-lg">
            <div className="grid grid-cols-2 gap-2 overflow-hidden rounded-2xl">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&h=500&q=80" alt="Before" className="w-full h-full object-cover grayscale opacity-80" referrerPolicy="no-referrer" />
                <div className="absolute bottom-4 left-4 bg-black/50 text-white text-xs px-2 py-1 rounded">BEFORE</div>
              </div>
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=400&h=500&q=80" alt="After" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute bottom-4 left-4 bg-[#25D366] text-white text-xs px-2 py-1 rounded">AFTER (Day 14)</div>
              </div>
            </div>
            <div className="mt-4 p-4">
              <p className="text-[#0A1F44] font-medium italic">"The dark spots on my cheeks are almost gone. I finally feel confident again."</p>
              <p className="mt-2 text-sm font-bold text-gray-500">— Kemi from Abuja</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { 
      title: "Omo, this is magic!",
      name: "Chidinma O.", 
      date: "2 days ago",
      text: "I've tried everything for my acne but FLAY is the only thing that worked. My face is so clear now. God bless you guys." 
    },
    { 
      title: "My wife was right",
      name: "Ibrahim K.", 
      date: "1 week ago",
      text: "I was skeptical because I'm a man, but my wife bought it for me. My face is fresh and the oiliness has reduced drastically. Highly recommended." 
    },
    { 
      title: "Premium quality",
      name: "Blessing A.", 
      date: "2 weeks ago",
      text: "Fast delivery and the packaging is premium. My skin is glowing and people keep asking me what I'm using. I'm on my second bottle now." 
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">Customer Reviews</h2>
          <div className="flex justify-center items-center space-x-2">
            <div className="flex space-x-1 text-yellow-400">
              {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={20} />)}
            </div>
            <span className="font-bold text-lg">4.9</span>
            <span className="text-gray-400 text-sm">(1,240 reviews)</span>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-[#FDFBF7] border border-gray-100 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <div className="flex space-x-0.5 text-yellow-400">
                  {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={12} />)}
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{review.date}</span>
              </div>
              <h3 className="font-bold text-[#0A1F44] mb-2">{review.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">"{review.text}"</p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-200/50">
                <span className="text-xs font-bold text-[#0A1F44]">{review.name}</span>
                <span className="flex items-center space-x-1 text-[10px] text-[#25D366] font-bold uppercase">
                  <CheckCircle2 size={10} />
                  <span>Verified Purchase</span>
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <button className="text-[#0A1F44] font-bold text-sm underline underline-offset-4 hover:opacity-70 transition-opacity">
            Read all 1,240 reviews
          </button>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "Is it safe for sensitive skin?", a: "Yes! Our products are formulated with gentle but effective ingredients that won't irritate your skin. We always recommend a patch test first." },
    { q: "How long before I see results?", a: "Most customers see a visible difference in skin texture and glow within 7-14 days. For dark spots, consistent use for 21-30 days is recommended." },
    { q: "Can I use it with other brands?", a: "While you can, we recommend using the full FLAY set for the best results as our products are designed to work together." },
    { q: "Do you deliver nationwide?", a: "Yes! We deliver to all 36 states in Nigeria. Delivery takes 1-3 days depending on your location." },
  ];

  return (
    <section className="py-20 bg-[#FDFBF7]">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-[#0A1F44] mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden border border-gray-100">
              <button 
                className="w-full p-6 text-left flex justify-between items-center font-bold text-[#0A1F44]"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span>{faq.q}</span>
                {openIndex === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6 text-gray-600"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-24 bg-[#0A1F44] text-white text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to Start Your <br /> Glow Journey?</h2>
        <p className="text-xl text-gray-300 mb-12">
          Don't wait until tomorrow. Your smooth, confident skin is just one click away.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <button className="bg-white text-[#0A1F44] px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-2xl flex items-center justify-center space-x-3">
            <ShoppingBag size={24} />
            <span>Order Now</span>
          </button>
          <button className="bg-[#25D366] text-white px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-2xl flex items-center justify-center space-x-3">
            <MessageCircle size={24} />
            <span>Chat on WhatsApp</span>
          </button>
        </div>
        <p className="mt-12 text-gray-400 flex items-center justify-center space-x-4">
          <span className="flex items-center space-x-1"><CheckCircle2 size={16} className="text-[#E8E1D5]" /> <span>Bank Transfer</span></span>
          <span className="flex items-center space-x-1"><CheckCircle2 size={16} className="text-[#E8E1D5]" /> <span>Paystack</span></span>
          <span className="flex items-center space-x-1"><CheckCircle2 size={16} className="text-[#E8E1D5]" /> <span>Fast Delivery</span></span>
        </p>
      </div>
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#E8E1D5] rounded-full filter blur-[120px] opacity-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E8E1D5] rounded-full filter blur-[150px] opacity-10"></div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white py-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
        <div className="text-2xl font-bold tracking-tighter text-[#0A1F44]">
          FLAY <span className="font-light">SKINCARE</span>
        </div>
        <div className="flex space-x-8 text-sm text-gray-500 font-medium">
          <a href="#" className="hover:text-[#0A1F44]">Terms</a>
          <a href="#" className="hover:text-[#0A1F44]">Privacy</a>
          <a href="#" className="hover:text-[#0A1F44]">Shipping</a>
          <a href="#" className="hover:text-[#0A1F44]">Contact</a>
        </div>
        <div className="text-sm text-gray-400">
          © {new Date().getFullYear()} FLAY Skincare Nigeria. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

const StickyWhatsApp = () => {
  return (
    <motion.a 
      href="https://wa.me/2349161025302" // Placeholder number
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
    >
      <MessageCircle size={32} />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-bold whitespace-nowrap">
        Chat with us
      </span>
    </motion.a>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#0A1F44] selection:bg-[#E8E1D5] selection:text-[#0A1F44]">
      <Navbar />
      <main>
        <Hero />
        <TrustBadges />
        <ProblemSection />
        <SolutionSection />
        <ProductShowcase />
        <HowItWorks />
        <BeforeAfter />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyWhatsApp />
    </div>
  );
}
