import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Droplets, Sun, Leaf, ChevronRight } from 'lucide-react';
import type { Plant } from '../data/plants';

interface PlantCardProps {
  plant: Plant;
  showHealth?: boolean;
  variant?: 'grid' | 'compact';
}

const careLevelColors: Record<string, string> = {
  Easy: 'bg-[#E8F5E9] text-[#2E7D32] dark:bg-[#1A3A1B] dark:text-[#81C784]',
  Medium: 'bg-[#FFF3E0] text-[#E65100] dark:bg-[#2A1E0D] dark:text-[#FFB74D]',
  Hard: 'bg-[#FCE4EC] text-[#880E4F] dark:bg-[#2A0D1A] dark:text-[#F48FB1]',
};

const sunlightLabels: Record<string, string> = {
  low: 'Low Light',
  medium: 'Partial Sun',
  high: 'Full Sun',
};

export function PlantCard({ plant, showHealth = false, variant = 'grid' }: PlantCardProps) {
  const navigate = useNavigate();

  if (variant === 'compact') {
    return (
      <motion.div
        whileHover={{ x: 4 }}
        onClick={() => navigate(`/dashboard/plants/${plant.id}`)}
        className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-[#F0F7F0] dark:hover:bg-[#1A2F1B] transition-colors"
      >
        <img src={plant.image} alt={plant.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm text-[#1C2B1D] dark:text-[#E8F5E9] truncate" style={{ fontWeight: 500 }}>{plant.name}</p>
          <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] truncate">{plant.nextWatering === 'Today' ? '💧 Water today' : `Next water: ${plant.nextWatering}`}</p>
        </div>
        <div className="flex-shrink-0">
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: `conic-gradient(#66BB6A ${plant.health}%, #E8F5E9 0)` }}>
            <div className="w-5 h-5 rounded-full bg-white dark:bg-[#152016] flex items-center justify-center">
              <span className="text-[8px] text-[#2E7D32] dark:text-[#66BB6A]" style={{ fontWeight: 700 }}>{plant.health}</span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(46,125,50,0.15)' }}
      transition={{ duration: 0.3 }}
      onClick={() => navigate(`/dashboard/plants/${plant.id}`)}
      className="bg-white dark:bg-[#152016] rounded-2xl overflow-hidden cursor-pointer border border-[#E8F5E9] dark:border-[#1E3320] group"
      style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={plant.image}
          alt={plant.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute top-3 right-3">
          <span className={`text-xs px-2.5 py-1 rounded-full ${careLevelColors[plant.careLevel]}`} style={{ fontWeight: 600 }}>
            {plant.careLevel}
          </span>
        </div>
        {plant.nextWatering === 'Today' && (
          <div className="absolute top-3 left-3 bg-[#2E7D32] text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1" style={{ fontWeight: 600 }}>
            <Droplets size={10} /> Water Now
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>{plant.name}</h3>
        <p className="text-xs text-[#8A9A8B] dark:text-[#6B8A6D] mt-0.5 italic">{plant.scientificName}</p>

        {/* Care Icons */}
        <div className="flex items-center gap-3 mt-3">
          <div className="flex items-center gap-1.5">
            <Droplets size={14} className="text-[#42A5F5]" />
            <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{plant.wateringFrequency}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sun size={14} className="text-[#FFA726]" />
            <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{sunlightLabels[plant.sunlight]}</span>
          </div>
        </div>

        {/* Health Bar */}
        {showHealth && (
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Health</span>
              <span className="text-xs text-[#2E7D32] dark:text-[#66BB6A]" style={{ fontWeight: 600 }}>{plant.health}%</span>
            </div>
            <div className="h-1.5 bg-[#E8F5E9] dark:bg-[#1A3A1B] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${plant.health}%` }}
                transition={{ duration: 1, delay: 0.2 }}
                className="h-full rounded-full"
                style={{ background: plant.health > 85 ? '#66BB6A' : plant.health > 60 ? '#FFA726' : '#EF5350' }}
              />
            </div>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {plant.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-xs px-2 py-0.5 bg-[#F0F7F0] dark:bg-[#1A2F1B] text-[#4CAF50] dark:text-[#81C784] rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* View Details */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
            <Leaf size={12} className="text-[#4CAF50]" />
            <span>{plant.space.join(', ')}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-[#2E7D32] dark:text-[#66BB6A] opacity-0 group-hover:opacity-100 transition-opacity" style={{ fontWeight: 500 }}>
            View Details <ChevronRight size={12} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
