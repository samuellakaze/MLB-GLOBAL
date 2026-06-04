"use client";
import { useState, useEffect, useRef } from "react";
import {
  TrendingUp,
  Users,
  Globe,
  Lightbulb,
  Shield,
  Target,
  ChevronDown,
  Menu,
  X,
  MapPin,
  ArrowRight,
  Mail,
  Phone,
  Briefcase,
  Leaf,
  BarChart3,
  Star,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Mission", href: "#mission" },
  { label: "What We Do", href: "#what-we-do" },
  { label: "Our Values", href: "#values" },
  { label: "Impact", href: "#impact" },
  { label: "Contact", href: "#contact" },
];

const PILLARS = [
  {
    icon: TrendingUp,
    title: "Capital & Investment",
    description:
      "We provide the financial resources that promising African businesses need to get off the ground and scale to the next level.",
  },
  {
    icon: Lightbulb,
    title: "Strategic Support",
    description:
      "Beyond funding, we offer hands-on strategic guidance — helping entrepreneurs make sound business and financial decisions.",
  },
  {
    icon: Users,
    title: "Mentorship & Networks",
    description:
      "We connect founders with seasoned leaders, industry experts, and a powerful network built to open doors.",
  },
  {
    icon: Globe,
    title: "Continental Vision",
    description:
      "Our investments are designed to create ripple effects — generating jobs, strengthening communities, and driving Africa's economic growth.",
  },
];

const VALUES = [
  {
    icon: Shield,
    title: "Integrity",
    desc: "We operate with transparency and honesty in every partnership we build.",
  },
  {
    icon: Target,
    title: "Impact-First",
    desc: "Every decision we make is measured by the lasting value it creates for entrepreneurs and communities.",
  },
  {
    icon: Users,
    title: "People Over Profit",
    desc: "We believe empowered people build thriving economies. Our founders are our greatest investment.",
  },
  {
    icon: Globe,
    title: "Pan-African",
    desc: "Africa is our home and our focus. We are committed to the continent's transformation from within.",
  },
];

const STATS = [
  { value: "1B+", label: "Africans We Aim to Impact" },
  { value: "54", label: "Countries Across the Continent" },
  { value: "∞", label: "Potential of African Talent" },
  { value: "1", label: "Legacy Being Built" },
];

const IMPACT_CARDS = [
  {
    title: "Job Creation",
    desc: "Every business we back creates employment, dignity, and opportunity for African families.",
    icon: Briefcase,
  },
  {
    title: "Sustainable Growth",
    desc: "We prioritize businesses built to last — generating enduring value for communities and investors alike.",
    icon: Leaf,
  },
  {
    title: "Economic Transformation",
    desc: "By backing overlooked founders, we're rewriting Africa's economic story from the ground up.",
    icon: BarChart3,
  },
];

export default function MLBGlobalPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-[#05070f] text-white min-h-screen overflow-x-hidden">
      {/* ── NAVBAR ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#05070f]/95 backdrop-blur-md shadow-lg shadow-black/40"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#F0C96B] flex items-center justify-center font-black text-black text-xs tracking-widest">
              MLB
            </div>
            <span className="text-xl font-black tracking-widest text-white">
              MLB <span className="text-[#C9A84C]">GLOBAL</span>
            </span>
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-sm text-gray-300 hover:text-[#C9A84C] transition-colors tracking-wide"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contact")}
              className="bg-[#C9A84C] text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-[#F0C96B] transition-colors tracking-wide"
            >
              Get In Touch
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden bg-[#0a0e1c] border-t border-white/10 px-6 py-6 flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-left text-gray-300 hover:text-[#C9A84C] text-base tracking-wide transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contact")}
              className="bg-[#C9A84C] text-black px-5 py-3 rounded-full text-sm font-bold w-fit hover:bg-[#F0C96B] transition-colors"
            >
              Get In Touch
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* Layered bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#05070f] via-[#0a1028] to-[#05070f]" />
        {/* Hero background image */}
        <img
          src="https://raw.createusercontent.com/97903512-0e73-42ad-9b34-8ffbda6adb65/"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[700px] h-[700px] rounded-full bg-[#C9A84C]/8 blur-[140px]" />
        </div>
        {/* Decorative horizontal lines */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
          <div className="absolute bottom-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 border border-[#C9A84C]/30 rounded-full px-4 py-1.5 mb-8 text-xs tracking-widest text-[#C9A84C] uppercase bg-[#C9A84C]/5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
            Africa's Next Chapter Starts Here
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none mb-6">
            <span className="text-white">MLB</span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A84C] via-[#F0C96B] to-[#C9A84C]">
              GLOBAL
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-300 font-light leading-relaxed max-w-2xl mx-auto mb-4 tracking-wide">
            Building one of{" "}
            <span className="text-[#C9A84C] font-semibold">
              Africa's leading holding companies
            </span>{" "}
            — one bold entrepreneur at a time.
          </p>

          <p className="text-base md:text-lg text-gray-500 max-w-xl mx-auto mb-12 leading-relaxed">
            We invest in young entrepreneurs and promising businesses that are
            often overlooked — providing the capital, resources, and strategic
            support to help them grow, scale, and reach their full potential.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollTo("#mission")}
              className="flex items-center gap-2 justify-center bg-gradient-to-r from-[#C9A84C] to-[#F0C96B] text-black px-8 py-4 rounded-full font-bold text-base hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-[#C9A84C]/20"
            >
              Our Mission <ArrowRight size={18} />
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="flex items-center gap-2 justify-center border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-base hover:border-[#C9A84C]/50 hover:bg-white/5 transition-all"
            >
              Work With Us
            </button>
          </div>
        </div>

        <button
          onClick={() => scrollTo("#mission")}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 hover:text-[#C9A84C] transition-colors"
          style={{ animation: "bounceY 2s ease-in-out infinite" }}
        >
          <ChevronDown size={28} />
        </button>
      </section>

      {/* ── MISSION ── */}
      <section id="mission" className="py-24 md:py-32 px-6 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent" />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
              Our Mission
            </p>
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-8 text-white">
              Unlocking Africa's{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A84C] to-[#F0C96B]">
                Untapped Potential
              </span>
            </h2>
            <div className="space-y-5 text-gray-400 leading-relaxed text-base">
              <p>
                Africa is full of talented and innovative people with ideas that
                can transform industries and communities. Yet too many of these
                businesses struggle to access the funding and resources needed
                to grow.
              </p>
              <p>
                At MLB GLOBAL, we exist to change that. We identify
                high-potential ventures, invest in their success, and help them
                make sound business and financial decisions that create
                long-term value.
              </p>
              <p className="text-gray-300 font-medium">
                More than building a successful company — we are building a{" "}
                <span className="text-[#C9A84C]">legacy</span> that empowers
                entrepreneurs, strengthens communities, and drives prosperity
                across the continent.
              </p>
            </div>
          </div>

          {/* Quote card */}
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-br from-[#C9A84C]/20 to-transparent rounded-3xl blur-xl" />
            <div className="relative bg-[#0d1020] border border-white/10 rounded-3xl p-8 md:p-10 overflow-hidden">
              {/* Africa silhouette watermark */}
              <img
                src="https://raw.createusercontent.com/52dc5a75-ec43-4d6c-8f59-be3d1f4e737a/"
                alt=""
                className="absolute bottom-0 right-0 w-40 h-40 object-contain opacity-10 pointer-events-none"
              />
              <div className="text-6xl text-[#C9A84C] font-serif leading-none mb-4">
                "
              </div>
              <p className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-6">
                I want to build a legacy that empowers entrepreneurs,
                strengthens communities, and drives prosperity across Africa.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#F0C96B] flex items-center justify-center font-black text-black text-xs">
                  MLB
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">MLB Global</p>
                  <p className="text-gray-500 text-xs">Founder's Vision</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="py-16 px-6 bg-[#C9A84C]/5 border-y border-[#C9A84C]/10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((stat) => (
            <div key={stat.label} className="space-y-2">
              <p className="text-4xl md:text-5xl font-black text-[#C9A84C]">
                {stat.value}
              </p>
              <p className="text-gray-400 text-sm tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section id="what-we-do" className="py-24 md:py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
              What We Do
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              How We{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A84C] to-[#F0C96B]">
                Invest & Support
              </span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">
              We go beyond just writing cheques. Our model combines capital with
              deep, hands-on support to give founders what they truly need to
              succeed.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={i}
                  className="group relative bg-[#0d1020] border border-white/8 rounded-2xl p-7 hover:border-[#C9A84C]/40 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#C9A84C]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-[#C9A84C]/10 flex items-center justify-center mb-5 group-hover:bg-[#C9A84C]/20 transition-colors">
                      <Icon size={22} className="text-[#C9A84C]" />
                    </div>
                    <h3 className="text-white font-bold text-lg mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section id="values" className="py-24 md:py-32 px-6 bg-[#080b18]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
              Our Values
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              What We{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A84C] to-[#F0C96B]">
                Stand For
              </span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              These aren't just words on a wall. They are the principles that
              guide every investment and every partnership we build.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {VALUES.map((val, i) => {
              const Icon = val.icon;
              return (
                <div
                  key={i}
                  className="flex gap-5 bg-[#0d1020] border border-white/8 rounded-2xl p-7 hover:border-[#C9A84C]/30 transition-all group"
                >
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-[#C9A84C]/10 flex items-center justify-center group-hover:bg-[#C9A84C]/20 transition-colors mt-0.5">
                    <Icon size={20} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-2">
                      {val.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── IMPACT ── */}
      <section
        id="impact"
        className="py-24 md:py-32 px-6 relative overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9A84C]/5 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
              Our Impact
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              The Legacy We're{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A84C] to-[#F0C96B]">
                Building
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {IMPACT_CARDS.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="text-center bg-[#0d1020] border border-white/8 rounded-2xl p-8 hover:border-[#C9A84C]/30 transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#C9A84C]/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-[#C9A84C]/20 transition-colors">
                    <Icon size={26} className="text-[#C9A84C]" />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Vision statement */}
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#C9A84C]/15 via-[#0d1020] to-[#0d1020]" />
            <div className="relative border border-[#C9A84C]/20 rounded-3xl px-8 md:px-16 py-14 text-center">
              <Star className="text-[#C9A84C] mx-auto mb-6" size={28} />
              <p className="text-2xl md:text-3xl font-bold text-white leading-relaxed mb-6 max-w-3xl mx-auto">
                "Africa is full of talented and innovative people with ideas
                that can{" "}
                <span className="text-[#C9A84C]">
                  transform industries and communities
                </span>
                . We are here to make sure the world sees that."
              </p>
              <div className="inline-flex items-center gap-2 text-[#C9A84C] text-sm tracking-widest uppercase font-semibold">
                <MapPin size={14} />
                Pan-African · Global Vision
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        className="py-24 md:py-32 px-6 bg-[#080b18] border-t border-white/5"
      >
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
            Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to Build{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A84C] to-[#F0C96B]">
              Something Great?
            </span>
          </h2>
          <p className="text-gray-400 leading-relaxed mb-12 text-lg">
            Whether you're an entrepreneur looking for a partner, or a business
            looking to grow — we want to hear your story. Reach out and let's
            start the conversation.
          </p>
          <ContactForm />
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#05070f] border-t border-white/5 px-6 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#F0C96B] flex items-center justify-center font-black text-black text-xs tracking-widest">
              MLB
            </div>
            <span className="text-base font-black tracking-widest text-white">
              MLB <span className="text-[#C9A84C]">GLOBAL</span>
            </span>
          </div>
          <p className="text-gray-600 text-sm text-center">
            © 2026 MLB Global. Empowering Africa's entrepreneurs. Building a
            lasting legacy.
          </p>
          <div className="flex gap-6 flex-wrap justify-center">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => {
                  const el = document.querySelector(link.href);
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-gray-500 hover:text-[#C9A84C] text-xs tracking-wide transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </footer>

      <style jsx global>{`
        html { scroll-behavior: smooth; }
        @keyframes bounceY {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(10px); }
        }
      `}</style>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    type: "entrepreneur",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#0d1020] border border-[#C9A84C]/30 rounded-2xl p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-[#C9A84C]/15 flex items-center justify-center mx-auto mb-5">
          <Star className="text-[#C9A84C]" size={30} />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">
          Message Received!
        </h3>
        <p className="text-gray-400">
          Thank you for reaching out. The MLB Global team will be in touch
          shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#0d1020] border border-white/8 rounded-2xl p-8 text-left space-y-5"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-gray-400 text-sm mb-2 block">Your Name</label>
          <input
            required
            className="w-full bg-[#080b18] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9A84C]/50 transition-colors placeholder-gray-600"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label className="text-gray-400 text-sm mb-2 block">
            Email Address
          </label>
          <input
            required
            type="email"
            className="w-full bg-[#080b18] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9A84C]/50 transition-colors placeholder-gray-600"
            placeholder="your@email.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="text-gray-400 text-sm mb-2 block">I am a...</label>
        <div className="flex gap-3 flex-wrap">
          {["entrepreneur", "investor", "partner", "other"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setForm({ ...form, type: t })}
              className={`px-4 py-2 rounded-full text-xs font-semibold capitalize tracking-wide border transition-all ${
                form.type === t
                  ? "bg-[#C9A84C] text-black border-[#C9A84C]"
                  : "border-white/15 text-gray-400 hover:border-[#C9A84C]/40"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-gray-400 text-sm mb-2 block">Your Message</label>
        <textarea
          required
          rows={5}
          className="w-full bg-[#080b18] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9A84C]/50 transition-colors placeholder-gray-600 resize-none"
          placeholder="Tell us about yourself, your business, or how you'd like to collaborate..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#C9A84C] to-[#F0C96B] text-black font-bold py-4 rounded-xl hover:opacity-90 transition-all disabled:opacity-60 text-base tracking-wide"
      >
        {loading ? (
          "Sending..."
        ) : (
          <>
            Send Message <ArrowRight size={18} />
          </>
        )}
      </button>
    </form>
  );
}
