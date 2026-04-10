import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft, Droplets, Sun, Leaf, Thermometer, Wind,
  CheckCircle, Lightbulb, BookOpen, AlertCircle, Plus, Edit3,
  Heart, Share2, BarChart2
} from 'lucide-react';
import { plantsData } from '../data/plants';

type Tab = 'overview' | 'care' | 'tips';

const careLevelColors: Record<string, { bg: string; text: string; darkBg: string; darkText: string }> = {
  Easy: { bg: '#E8F5E9', text: '#2E7D32', darkBg: '#1A3A1B', darkText: '#81C784' },
  Medium: { bg: '#FFF3E0', text: '#E65100', darkBg: '#2A1E0D', darkText: '#FFB74D' },
  Hard: { bg: '#FCE4EC', text: '#880E4F', darkBg: '#2A0D1A', darkText: '#F48FB1' },
};

export default function PlantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [watered, setWatered] = useState(false);
  const [liked, setLiked] = useState(false);

  const plant = plantsData.find(p => p.id === id);

  if (!plant) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
        <p className="text-6xl mb-4">🌵</p>
        <h2 className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-2" style={{ fontWeight: 600 }}>Plant not found</h2>
        <button onClick={() => navigate('/dashboard')} className="bg-[#2E7D32] text-white px-5 py-2.5 rounded-xl mt-4" style={{ fontWeight: 600 }}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const clr = careLevelColors[plant.careLevel];

  const tabs: { id: Tab; label: string; icon: typeof BookOpen }[] = [
    { id: 'overview', label: 'Overview', icon: Leaf },
    { id: 'care', label: 'Care Guide', icon: BookOpen },
    { id: 'tips', label: 'Tips', icon: Lightbulb },
  ];

  return (
    <div className="min-h-screen font-[Poppins]">
      {/* Hero Image */}
      <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden">
        <img
          src={plant.image}
          alt={plant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setLiked(l => !l)}
            className={`w-10 h-10 rounded-xl backdrop-blur-sm border flex items-center justify-center transition-all ${
              liked ? 'bg-[#E53935] border-[#E53935] text-white' : 'bg-white/20 border-white/30 text-white'
            }`}
          >
            <Heart size={16} className={liked ? 'fill-white' : ''} />
          </motion.button>
          <button className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
            <Share2 size={16} />
          </button>
        </div>

        {/* Plant Name Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-end justify-between">
            <div>
              <span className="inline-block text-xs px-3 py-1 rounded-full mb-2" style={{ backgroundColor: clr.bg, color: clr.text, fontWeight: 600 }}>
                {plant.careLevel} Care
              </span>
              <h1 className="text-white" style={{ fontWeight: 700, fontSize: '1.8rem', letterSpacing: '-0.02em' }}>{plant.name}</h1>
              <p className="text-white/70 italic">{plant.scientificName}</p>
            </div>
            <div className="text-right">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-xl px-3 py-2">
                <BarChart2 size={14} className="text-[#A5D6A7]" />
                <div>
                  <p className="text-white text-xs" style={{ fontWeight: 700 }}>{plant.health}%</p>
                  <p className="text-white/60 text-xs">Health</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 md:p-6 lg:p-8">
        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-4 gap-3 mb-6"
        >
          {[
            { icon: Droplets, label: 'Watering', value: plant.wateringFrequency, color: '#1976D2', bg: '#E3F2FD' },
            { icon: Sun, label: 'Sunlight', value: plant.sunlight === 'low' ? 'Low Light' : plant.sunlight === 'medium' ? 'Partial Sun' : 'Full Sun', color: '#F57C00', bg: '#FFF3E0' },
            { icon: Thermometer, label: 'Temp', value: plant.temperature, color: '#E53935', bg: '#FFEBEE' },
            { icon: Wind, label: 'Humidity', value: plant.humidity, color: '#00897B', bg: '#E0F2F1' },
          ].map(stat => (
            <div key={stat.label} className="bg-white dark:bg-[#152016] rounded-2xl p-3 md:p-4 border border-[#E8F5E9] dark:border-[#1E3320] text-center"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div className="w-8 h-8 rounded-xl mx-auto flex items-center justify-center mb-2" style={{ backgroundColor: stat.bg }}>
                <stat.icon size={16} style={{ color: stat.color }} />
              </div>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-0.5">{stat.label}</p>
              <p className="text-xs text-[#1C2B1D] dark:text-[#E8F5E9] leading-tight" style={{ fontWeight: 600 }}>{stat.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-3 mb-6"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setWatered(w => !w)}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl transition-all ${
              watered
                ? 'bg-[#E3F2FD] text-[#1976D2] border-2 border-[#90CAF9]'
                : 'bg-[#1976D2] text-white hover:bg-[#1565C0]'
            }`}
            style={{ fontWeight: 600 }}
          >
            <Droplets size={18} />
            {watered ? 'Watered ✓' : 'Mark as Watered'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#E8F5E9] dark:bg-[#1A3A1B] text-[#2E7D32] dark:text-[#66BB6A] hover:bg-[#D8EFD9] transition-colors"
            style={{ fontWeight: 600 }}
          >
            <Plus size={18} /> Log Care
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="w-12 flex items-center justify-center rounded-xl bg-[#F0F7F0] dark:bg-[#1A2F1B] text-[#6B7280] dark:text-[#9CA3AF] hover:bg-[#E8F5E9] transition-colors"
          >
            <Edit3 size={16} />
          </motion.button>
        </motion.div>

        {/* Health Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="bg-white dark:bg-[#152016] rounded-2xl p-5 border border-[#E8F5E9] dark:border-[#1E3320] mb-6"
          style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>Plant Health Score</h3>
            <span style={{ fontWeight: 700, color: plant.health > 85 ? '#2E7D32' : plant.health > 60 ? '#F57C00' : '#E53935', fontSize: '1.2rem' }}>
              {plant.health}%
            </span>
          </div>
          <div className="h-3 bg-[#E8F5E9] dark:bg-[#1A3A1B] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${plant.health}%` }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{
                background: plant.health > 85
                  ? 'linear-gradient(90deg, #A5D6A7, #66BB6A)'
                  : plant.health > 60
                    ? 'linear-gradient(90deg, #FFE082, #FFA726)'
                    : 'linear-gradient(90deg, #EF9A9A, #EF5350)'
              }}
            />
          </div>
          <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-2">
            {plant.health > 85 ? '🌿 Your plant is thriving! Keep up the great care.' :
             plant.health > 60 ? '⚠️ Your plant needs some attention.' : '🚨 Urgent care needed.'}
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white dark:bg-[#152016] rounded-2xl border border-[#E8F5E9] dark:border-[#1E3320] overflow-hidden"
          style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
        >
          {/* Tab Headers */}
          <div className="flex border-b border-[#E8F5E9] dark:border-[#1E3320]">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm transition-all relative ${
                  activeTab === tab.id
                    ? 'text-[#2E7D32] dark:text-[#66BB6A]'
                    : 'text-[#9CA3AF] hover:text-[#6B7280]'
                }`}
                style={{ fontWeight: activeTab === tab.id ? 600 : 400 }}
              >
                <tab.icon size={15} />
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div layoutId="tab-line" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2E7D32] dark:bg-[#66BB6A]" />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  <p className="text-[#374151] dark:text-[#D1FAE5] leading-relaxed">{plant.description}</p>
                  <div>
                    <h4 className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-3" style={{ fontWeight: 600 }}>Plant Details</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Soil Type', value: plant.soil },
                        { label: 'Space', value: plant.space.join(', ') },
                        { label: 'Next Watering', value: plant.nextWatering },
                        { label: 'Care Level', value: plant.careLevel },
                      ].map(detail => (
                        <div key={detail.label} className="bg-[#F4F9F4] dark:bg-[#0D1F0E] rounded-xl p-3">
                          <p className="text-xs text-[#9CA3AF] mb-0.5">{detail.label}</p>
                          <p className="text-sm text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 500 }}>{detail.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-3" style={{ fontWeight: 600 }}>Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {plant.tags.map(tag => (
                        <span key={tag} className="text-sm px-3 py-1.5 bg-[#E8F5E9] dark:bg-[#1A3A1B] text-[#2E7D32] dark:text-[#81C784] rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'care' && (
                <motion.div
                  key="care"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  {[
                    { icon: Droplets, label: '💧 Watering', value: plant.careGuide.watering, color: '#1976D2', bg: '#E3F2FD' },
                    { icon: Sun, label: '☀️ Sunlight', value: plant.careGuide.sunlight, color: '#F57C00', bg: '#FFF3E0' },
                    { icon: Leaf, label: '🌱 Fertilizing', value: plant.careGuide.fertilizer, color: '#2E7D32', bg: '#E8F5E9' },
                    { icon: CheckCircle, label: '✂️ Pruning', value: plant.careGuide.pruning, color: '#6A1B9A', bg: '#F3E5F5' },
                  ].map(item => (
                    <div key={item.label} className="flex gap-4 p-4 bg-[#F4F9F4] dark:bg-[#0D1F0E] rounded-xl">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: item.bg }}>
                        <item.icon size={18} style={{ color: item.color }} />
                      </div>
                      <div>
                        <p className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-1" style={{ fontWeight: 600 }}>{item.label}</p>
                        <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'tips' && (
                <motion.div
                  key="tips"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-2 p-3 bg-[#FFF8E1] dark:bg-[#2A1E00] border border-[#FFE082] dark:border-[#6A4D00] rounded-xl mb-4">
                    <AlertCircle size={16} className="text-[#F57C00] flex-shrink-0" />
                    <p className="text-sm text-[#E65100] dark:text-[#FFB74D]" style={{ fontWeight: 500 }}>
                      Pro tips from our plant experts!
                    </p>
                  </div>
                  {plant.tips.map((tip, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex gap-3 p-4 bg-[#F4F9F4] dark:bg-[#0D1F0E] rounded-xl"
                    >
                      <div className="w-6 h-6 rounded-full bg-[#2E7D32] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs" style={{ fontWeight: 700 }}>{i + 1}</span>
                      </div>
                      <p className="text-sm text-[#374151] dark:text-[#D1FAE5] leading-relaxed">{tip}</p>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Related Plants */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6"
        >
          <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-4" style={{ fontWeight: 600 }}>Similar Plants</h3>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {plantsData.filter(p => p.id !== id && p.space.some(s => plant.space.includes(s))).slice(0, 4).map(p => (
              <motion.button
                key={p.id}
                whileHover={{ scale: 1.03 }}
                onClick={() => navigate(`/dashboard/plants/${p.id}`)}
                className="flex-shrink-0 w-36 bg-white dark:bg-[#152016] rounded-2xl overflow-hidden border border-[#E8F5E9] dark:border-[#1E3320] text-left"
                style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
              >
                <img src={p.image} alt={p.name} className="w-full h-24 object-cover" />
                <div className="p-2">
                  <p className="text-xs text-[#1C2B1D] dark:text-[#E8F5E9] truncate" style={{ fontWeight: 600 }}>{p.name}</p>
                  <p className="text-xs text-[#9CA3AF] truncate">{p.careLevel}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
