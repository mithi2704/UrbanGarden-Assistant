import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import {
  Leaf, Bell, Microscope, BookOpen, CloudSun, Star, ArrowRight,
  CheckCircle, Moon, Sun, Menu, X, ChevronDown
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const features = [
  {
    icon: Bell,
    color: '#2E7D32',
    bg: '#E8F5E9',
    title: 'Smart Reminders',
    desc: 'AI-powered watering and care schedules tailored to your plant species and local climate.',
  },
  {
    icon: Microscope,
    color: '#1565C0',
    bg: '#E3F2FD',
    title: 'Disease Detection',
    desc: 'Upload a photo and our AI instantly identifies plant diseases with step-by-step treatment guidance.',
  },
  {
    icon: BookOpen,
    color: '#6A1B9A',
    bg: '#F3E5F5',
    title: 'Expert Guides',
    desc: 'Comprehensive care guides curated by expert botanists for over 500 urban plant species.',
  },
  {
    icon: CloudSun,
    color: '#E65100',
    bg: '#FFF3E0',
    title: 'Weather Sync',
    desc: 'Care recommendations that automatically adapt to your local weather and seasonal changes.',
  },
];

const benefits = [
  'Track all your plants in one beautiful dashboard',
  'Get notified before your plants need water',
  'Identify 500+ plant species instantly',
  'Connect with a community of urban gardeners',
  'Monitor soil, humidity, and sunlight levels',
];

const testimonials = [
  {
    name: 'Priya S.',
    location: 'Chennai',
    avatar: '🌸',
    rating: 5,
    text: "I've never successfully grown anything before, but UrbanGarden made it so simple! My balcony is now full of thriving herbs.",
  },
  {
    name: 'Alex M.',
    location: 'Mumbai',
    avatar: '🌿',
    rating: 5,
    text: 'My apartment went from bare concrete to a lush paradise in just 3 months. The disease detection saved my monstera!',
  },
  {
    name: 'Ritu K.',
    location: 'Bangalore',
    avatar: '🌺',
    rating: 5,
    text: 'The weather-sync feature is genius. My tomatoes have never been healthier! Best gardening app by far.',
  },
];

export default function Landing() {
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F9F4] dark:bg-[#0A160B] font-[Poppins]">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50">
        <div className="mx-4 mt-4">
          <div className="max-w-6xl mx-auto bg-white/80 dark:bg-[#152016]/80 backdrop-blur-md rounded-2xl border border-[#E8F5E9] dark:border-[#1E3320] px-5 py-3"
            style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#2E7D32] flex items-center justify-center">
                  <Leaf size={16} className="text-white" />
                </div>
                <span className="text-[#1C2B1D] dark:text-white" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                  Urban<span className="text-[#2E7D32]">Garden</span>
                </span>
              </div>

              <div className="hidden md:flex items-center gap-6">
                {['Features', 'Benefits', 'Testimonials'].map(item => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#2E7D32] dark:hover:text-[#66BB6A] transition-colors" style={{ fontWeight: 500 }}>
                    {item}
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button onClick={toggleTheme} className="w-9 h-9 rounded-xl bg-[#F0F7F0] dark:bg-[#1A2F1B] flex items-center justify-center text-[#2E7D32] dark:text-[#66BB6A]">
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                <button onClick={() => navigate('/dashboard')} className="hidden md:flex items-center gap-2 bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm px-4 py-2 rounded-xl transition-colors" style={{ fontWeight: 600 }}>
                  Dashboard <ArrowRight size={14} />
                </button>
                <button onClick={() => setMenuOpen(o => !o)} className="md:hidden w-9 h-9 rounded-xl bg-[#F0F7F0] dark:bg-[#1A2F1B] flex items-center justify-center text-[#2E7D32]">
                  {menuOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
              </div>
            </div>

            {menuOpen && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="md:hidden mt-3 pt-3 border-t border-[#E8F5E9] dark:border-[#1E3320] flex flex-col gap-2">
                {['Features', 'Benefits', 'Testimonials'].map(item => (
                  <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="text-sm text-[#4B5563] dark:text-[#9CA3AF] py-2 px-2 rounded-xl hover:bg-[#F0F7F0] dark:hover:bg-[#1A2F1B]" style={{ fontWeight: 500 }}>
                    {item}
                  </a>
                ))}
                <button onClick={() => navigate('/dashboard')} className="flex items-center justify-center gap-2 bg-[#2E7D32] text-white text-sm px-4 py-2.5 rounded-xl" style={{ fontWeight: 600 }}>
                  Go to Dashboard <ArrowRight size={14} />
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1759244569911-527a6b7eb889?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Urban garden"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(10,22,11,0.92) 0%, rgba(27,94,32,0.85) 50%, rgba(46,125,50,0.70) 100%)' }} />
        </div>

        {/* Hero Content — two-column layout */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-20 pb-16">
          <div className="flex items-center gap-8">
            {/* Left: text content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 min-w-0"
            >
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 text-[#A5D6A7] text-sm px-4 py-2 rounded-full mb-6" style={{ fontWeight: 500 }}>
                <Leaf size={14} /> Your Urban Garden Journey Starts Here
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl text-white mb-6" style={{ fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
                Grow Your Own<br />
                <span className="text-[#66BB6A]">Green Space</span> 🌱
              </h1>

              <p className="text-lg md:text-xl text-white/75 max-w-lg mb-10 leading-relaxed">
                Transform any urban space into a thriving garden. AI-powered plant care, smart reminders, and expert guidance — all in one beautiful app.
              </p>

              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 12px 32px rgba(102,187,106,0.4)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/recommendations')}
                  className="flex items-center gap-2 bg-[#66BB6A] hover:bg-[#4CAF50] text-white px-7 py-4 rounded-2xl transition-colors"
                  style={{ fontWeight: 700, fontSize: '1rem' }}
                >
                  Start Gardening <ArrowRight size={18} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 text-white px-7 py-4 rounded-2xl hover:bg-white/25 transition-colors"
                  style={{ fontWeight: 600, fontSize: '1rem' }}
                >
                  View Dashboard
                </motion.button>
              </div>

              <div className="flex items-center gap-8 mt-10">
                {[
                  { value: '10K+', label: 'Urban Gardeners' },
                  { value: '500+', label: 'Plant Species' },
                  { value: '98%', label: 'Success Rate' },
                ].map(stat => (
                  <div key={stat.label}>
                    <p className="text-white" style={{ fontWeight: 700, fontSize: '1.4rem' }}>{stat.value}</p>
                    <p className="text-white/60 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: floating cards */}
            <div className="hidden lg:flex flex-col items-end gap-4 flex-shrink-0 w-56 self-stretch justify-between py-8">
              {/* Plants Thriving Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-4 w-52"
                  style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-[#66BB6A] flex items-center justify-center text-white text-sm">🌿</div>
                    <div>
                      <p className="text-white text-xs" style={{ fontWeight: 600 }}>Plants Thriving</p>
                      <p className="text-[#A5D6A7] text-xs">7 of 8 healthy</p>
                    </div>
                  </div>
                  <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full w-[87%] bg-[#66BB6A] rounded-full" />
                  </div>
                </div>
              </motion.div>

              {/* Weather Sync Card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-4 w-52"
                  style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
                  <p className="text-[#A5D6A7] text-xs mb-1" style={{ fontWeight: 600 }}>Weather Sync ☁️</p>
                  <p className="text-white text-xs">Chennai · 32°C</p>
                  <p className="text-white/70 text-xs mt-0.5">Sunny – water today</p>
                </div>
              </motion.div>

              {/* Next Watering Card */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-4 w-52"
                  style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
                  <p className="text-[#A5D6A7] text-xs mb-1" style={{ fontWeight: 600 }}>Next Watering 💧</p>
                  <p className="text-white text-sm" style={{ fontWeight: 700 }}>Monstera</p>
                  <p className="text-white/70 text-xs">In 2 days</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
        >
          <ChevronDown size={28} />
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm text-[#2E7D32] dark:text-[#66BB6A] bg-[#E8F5E9] dark:bg-[#1A3A1B] px-4 py-2 rounded-full mb-4" style={{ fontWeight: 600 }}>
              Why UrbanGarden
            </span>
            <h2 className="text-3xl md:text-4xl text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
              Everything You Need to<br />
              <span className="text-[#2E7D32] dark:text-[#66BB6A]">Grow Successfully</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-[#152016] rounded-2xl p-6 border border-[#E8F5E9] dark:border-[#1E3320]"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: f.bg }}>
                  <f.icon size={22} style={{ color: f.color }} />
                </div>
                <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-2" style={{ fontWeight: 600 }}>{f.title}</h3>
                <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 px-6 bg-[#EDFAEE] dark:bg-[#0D1F0E]">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden aspect-[4/3]" style={{ boxShadow: '0 24px 60px rgba(46,125,50,0.2)' }}>
                <img
                  src="https://images.unsplash.com/photo-1772478298402-f75a7fc03f70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Urban balcony garden"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating stat */}
              <div className="absolute -bottom-6 -right-6 bg-white dark:bg-[#152016] rounded-2xl p-4 border border-[#E8F5E9] dark:border-[#1E3320]"
                style={{ boxShadow: '0 12px 32px rgba(0,0,0,0.12)' }}>
                <p className="text-[#2E7D32] dark:text-[#66BB6A]" style={{ fontWeight: 700, fontSize: '1.8rem' }}>500+</p>
                <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">Plant Species</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-sm text-[#2E7D32] dark:text-[#66BB6A] bg-[#E8F5E9] dark:bg-[#1A3A1B] px-4 py-2 rounded-full mb-4" style={{ fontWeight: 600 }}>
                Benefits
              </span>
              <h2 className="text-3xl md:text-4xl text-[#1C2B1D] dark:text-[#E8F5E9] mb-6" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
                Your Entire Garden<br />
                <span className="text-[#2E7D32] dark:text-[#66BB6A]">In Your Pocket</span>
              </h2>
              <p className="text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed mb-8">
                Whether you have a tiny windowsill or a sprawling terrace, UrbanGarden helps you create and maintain a thriving green sanctuary in your urban space.
              </p>
              <div className="space-y-3">
                {benefits.map((b, i) => (
                  <motion.div
                    key={b}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle size={20} className="text-[#66BB6A] flex-shrink-0 mt-0.5" />
                    <span className="text-[#374151] dark:text-[#D1FAE5]" style={{ fontWeight: 500 }}>{b}</span>
                  </motion.div>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/recommendations')}
                className="mt-8 flex items-center gap-2 bg-[#2E7D32] hover:bg-[#1B5E20] text-white px-6 py-3.5 rounded-xl transition-colors"
                style={{ fontWeight: 600 }}
              >
                Find Your Plants <ArrowRight size={16} />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm text-[#2E7D32] dark:text-[#66BB6A] bg-[#E8F5E9] dark:bg-[#1A3A1B] px-4 py-2 rounded-full mb-4" style={{ fontWeight: 600 }}>
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
              Loved by Urban Gardeners
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white dark:bg-[#152016] rounded-2xl p-6 border border-[#E8F5E9] dark:border-[#1E3320]"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} size={14} className="text-[#FFA726] fill-[#FFA726]" />
                  ))}
                </div>
                <p className="text-[#374151] dark:text-[#D1FAE5] leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E8F5E9] dark:bg-[#1A3A1B] flex items-center justify-center text-xl">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>{t.name}</p>
                    <p className="text-xs text-[#9CA3AF]">{t.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden text-center p-12"
            style={{ background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #388E3C 100%)', boxShadow: '0 24px 60px rgba(46,125,50,0.3)' }}
          >
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
            <div className="relative z-10">
              <p className="text-5xl mb-4">🌱</p>
              <h2 className="text-3xl md:text-4xl text-white mb-4" style={{ fontWeight: 700 }}>Ready to Start Your Urban Garden?</h2>
              <p className="text-white/75 mb-8 max-w-lg mx-auto">Join thousands of urban gardeners who've transformed their spaces into green havens.</p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 12px 32px rgba(0,0,0,0.3)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/recommendations')}
                className="bg-white text-[#2E7D32] px-8 py-4 rounded-2xl inline-flex items-center gap-2 hover:bg-[#E8F5E9] transition-colors"
                style={{ fontWeight: 700 }}
              >
                Start Gardening Free <ArrowRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[#E8F5E9] dark:border-[#1A3A1B]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#2E7D32] flex items-center justify-center">
                <Leaf size={14} className="text-white" />
              </div>
              <span className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 700 }}>Urban<span className="text-[#2E7D32]">Garden</span></span>
            </div>
            <p className="text-sm text-[#9CA3AF]">© 2026 UrbanGarden. Made with 🌿 for urban gardeners.</p>
            <div className="flex gap-4">
              {['Privacy', 'Terms', 'Contact'].map(item => (
                <a key={item} href="#" className="text-sm text-[#9CA3AF] hover:text-[#2E7D32] transition-colors">{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}