import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Filter, ArrowLeft, Leaf, Droplets, Sun, Wind } from 'lucide-react';
import { plantsData, type SpaceType, type Sunlight } from '../data/plants';
import { PlantCard } from '../components/PlantCard';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun as SunIcon } from 'lucide-react';

const spaceOptions: { value: SpaceType; label: string; emoji: string }[] = [
  { value: 'balcony', label: 'Balcony', emoji: '🏗️' },
  { value: 'indoor', label: 'Indoor', emoji: '🏠' },
  { value: 'terrace', label: 'Terrace', emoji: '🌇' },
];

const sunlightOptions: { value: Sunlight; label: string; emoji: string; desc: string }[] = [
  { value: 'low', label: 'Low Light', emoji: '🌑', desc: '< 3 hrs sun' },
  { value: 'medium', label: 'Partial Sun', emoji: '⛅', desc: '3–6 hrs sun' },
  { value: 'high', label: 'Full Sun', emoji: '☀️', desc: '> 6 hrs sun' },
];

export default function Recommendations() {
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [location, setLocation] = useState('Chennai, Tamil Nadu');
  const [selectedSpace, setSelectedSpace] = useState<SpaceType | null>(null);
  const [selectedSunlight, setSelectedSunlight] = useState<Sunlight | null>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const filteredPlants = plantsData.filter(plant => {
    if (selectedSpace && !plant.space.includes(selectedSpace)) return false;
    if (selectedSunlight && plant.sunlight !== selectedSunlight) return false;
    return true;
  });

  const handleSearch = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSearched(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F4F9F4] dark:bg-[#0A160B] font-[Poppins]">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/80 dark:bg-[#0D1F0E]/80 backdrop-blur-md border-b border-[#E8F5E9] dark:border-[#1A3A1B]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="w-9 h-9 rounded-xl bg-[#F0F7F0] dark:bg-[#1A2F1B] flex items-center justify-center text-[#2E7D32] dark:text-[#66BB6A] hover:bg-[#E8F5E9] transition-colors"
            >
              <ArrowLeft size={16} />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#2E7D32] flex items-center justify-center">
                <Leaf size={14} className="text-white" />
              </div>
              <span className="text-[#1C2B1D] dark:text-white" style={{ fontWeight: 700 }}>
                Urban<span className="text-[#2E7D32]">Garden</span>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="w-9 h-9 rounded-xl bg-[#F0F7F0] dark:bg-[#1A2F1B] flex items-center justify-center text-[#2E7D32] dark:text-[#66BB6A]">
              {isDark ? <SunIcon size={16} /> : <Moon size={16} />}
            </button>
            <button onClick={() => navigate('/dashboard')} className="bg-[#2E7D32] text-white text-sm px-4 py-2 rounded-xl hover:bg-[#1B5E20] transition-colors" style={{ fontWeight: 600 }}>
              Dashboard
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm text-[#2E7D32] dark:text-[#66BB6A] bg-[#E8F5E9] dark:bg-[#1A3A1B] px-4 py-2 rounded-full mb-4" style={{ fontWeight: 600 }}>
            🔍 Plant Finder
          </span>
          <h1 className="text-4xl md:text-5xl text-[#1C2B1D] dark:text-[#E8F5E9] mb-4" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
            Find Your Perfect Plants
          </h1>
          <p className="text-[#6B7280] dark:text-[#9CA3AF] max-w-lg mx-auto">
            Tell us about your space and we'll recommend the best plants for your urban garden.
          </p>
        </motion.div>

        {/* Filter Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-[#152016] rounded-3xl border border-[#E8F5E9] dark:border-[#1E3320] p-6 md:p-8 mb-10"
          style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}
        >
          <div className="grid md:grid-cols-3 gap-6">
            {/* Location */}
            <div>
              <label className="block text-[#374151] dark:text-[#D1FAE5] mb-2 text-sm" style={{ fontWeight: 600 }}>
                📍 Your Location
              </label>
              <div className="relative">
                <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                <input
                  type="text"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="w-full pl-9 pr-4 py-3 bg-[#F4F9F4] dark:bg-[#0A160B] border border-[#E8F5E9] dark:border-[#1A3A1B] focus:border-[#66BB6A] rounded-xl text-sm text-[#1C2B1D] dark:text-[#E8F5E9] outline-none transition-colors"
                />
              </div>
            </div>

            {/* Space Type */}
            <div>
              <label className="block text-[#374151] dark:text-[#D1FAE5] mb-2 text-sm" style={{ fontWeight: 600 }}>
                🏡 Space Type
              </label>
              <div className="flex gap-2">
                {spaceOptions.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setSelectedSpace(selectedSpace === opt.value ? null : opt.value)}
                    className={`flex-1 flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl border text-xs transition-all ${
                      selectedSpace === opt.value
                        ? 'border-[#2E7D32] bg-[#E8F5E9] dark:bg-[#1A3A1B] text-[#2E7D32] dark:text-[#66BB6A]'
                        : 'border-[#E8F5E9] dark:border-[#1E3320] text-[#6B7280] dark:text-[#9CA3AF] hover:border-[#A5D6A7]'
                    }`}
                    style={{ fontWeight: selectedSpace === opt.value ? 600 : 400 }}
                  >
                    <span className="text-lg">{opt.emoji}</span>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sunlight */}
            <div>
              <label className="block text-[#374151] dark:text-[#D1FAE5] mb-2 text-sm" style={{ fontWeight: 600 }}>
                ☀️ Sunlight Available
              </label>
              <div className="flex gap-2">
                {sunlightOptions.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setSelectedSunlight(selectedSunlight === opt.value ? null : opt.value)}
                    className={`flex-1 flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl border text-xs transition-all ${
                      selectedSunlight === opt.value
                        ? 'border-[#2E7D32] bg-[#E8F5E9] dark:bg-[#1A3A1B] text-[#2E7D32] dark:text-[#66BB6A]'
                        : 'border-[#E8F5E9] dark:border-[#1E3320] text-[#6B7280] dark:text-[#9CA3AF] hover:border-[#A5D6A7]'
                    }`}
                    style={{ fontWeight: selectedSunlight === opt.value ? 600 : 400 }}
                  >
                    <span className="text-lg">{opt.emoji}</span>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSearch}
              disabled={loading}
              className="flex items-center gap-2 bg-[#2E7D32] hover:bg-[#1B5E20] disabled:opacity-70 text-white px-8 py-3.5 rounded-xl transition-colors"
              style={{ fontWeight: 600 }}
            >
              {loading ? (
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                  <Leaf size={16} />
                </motion.div>
              ) : (
                <Search size={16} />
              )}
              {loading ? 'Finding Plants...' : 'Find My Plants'}
            </motion.button>
            {(selectedSpace || selectedSunlight) && (
              <button
                onClick={() => { setSelectedSpace(null); setSelectedSunlight(null); setSearched(false); }}
                className="text-sm text-[#9CA3AF] hover:text-[#EF5350] transition-colors"
                style={{ fontWeight: 500 }}
              >
                Clear filters
              </button>
            )}
          </div>
        </motion.div>

        {/* Results */}
        <AnimatePresence>
          {(searched || !loading) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600, fontSize: '1.2rem' }}>
                    {searched
                      ? `${filteredPlants.length} Plants Recommended for You 🌿`
                      : `All Plants (${plantsData.length})`}
                  </h2>
                  {searched && (
                    <p className="text-sm text-[#9CA3AF] mt-0.5">
                      Based on your {selectedSpace || 'any'} space with {selectedSunlight || 'any'} light in {location}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Filter size={16} className="text-[#9CA3AF]" />
                  <span className="text-sm text-[#9CA3AF]">
                    {selectedSpace || selectedSunlight ? 'Filtered' : 'All plants'}
                  </span>
                </div>
              </div>

              {filteredPlants.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-6xl mb-4">🌵</p>
                  <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-2" style={{ fontWeight: 600 }}>No plants found</h3>
                  <p className="text-[#9CA3AF]">Try adjusting your filters to see more options</p>
                  <button
                    onClick={() => { setSelectedSpace(null); setSelectedSunlight(null); }}
                    className="mt-4 bg-[#2E7D32] text-white px-5 py-2.5 rounded-xl text-sm hover:bg-[#1B5E20] transition-colors"
                    style={{ fontWeight: 600 }}
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {(searched ? filteredPlants : plantsData).map((plant, i) => (
                    <motion.div
                      key={plant.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                    >
                      <PlantCard plant={plant} />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tips Row */}
        {!searched && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 grid md:grid-cols-3 gap-4"
          >
            {[
              { icon: Droplets, color: '#42A5F5', bg: '#E3F2FD', title: 'Water Smart', desc: 'Match your watering schedule to your plant\'s needs and local climate.' },
              { icon: Sun, color: '#FFA726', bg: '#FFF3E0', title: 'Light Matters', desc: 'Understanding your space\'s light conditions is key to plant success.' },
              { icon: Wind, color: '#66BB6A', bg: '#E8F5E9', title: 'Fresh Air', desc: 'Good airflow prevents many common plant diseases. Open windows help!' },
            ].map(tip => (
              <div key={tip.title} className="flex items-start gap-4 bg-white dark:bg-[#152016] rounded-2xl p-5 border border-[#E8F5E9] dark:border-[#1E3320]">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: tip.bg }}>
                  <tip.icon size={18} style={{ color: tip.color }} />
                </div>
                <div>
                  <p className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-1" style={{ fontWeight: 600 }}>{tip.title}</p>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">{tip.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
