import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Plus, Search, Filter, Leaf } from 'lucide-react';
import { plantsData } from '../data/plants';
import { PlantCard } from '../components/PlantCard';

type FilterType = 'all' | 'indoor' | 'balcony' | 'terrace';

export default function MyPlants() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered = plantsData.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.scientificName.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || p.space.includes(filter);
    return matchSearch && matchFilter;
  });

  const filterOptions: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'All Plants' },
    { value: 'indoor', label: '🏠 Indoor' },
    { value: 'balcony', label: '🏗️ Balcony' },
    { value: 'terrace', label: '🌇 Terrace' },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 font-[Poppins]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6"
      >
        <div>
          <h1 className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 700, fontSize: '1.4rem' }}>My Plants</h1>
          <p className="text-sm text-[#9CA3AF]">{plantsData.length} plants in your collection</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/dashboard/add-plant')}
          className="flex items-center gap-2 bg-[#2E7D32] hover:bg-[#1B5E20] text-white px-5 py-3 rounded-xl transition-colors"
          style={{ fontWeight: 600 }}
        >
          <Plus size={16} /> Add Plant
        </motion.button>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex flex-col sm:flex-row gap-3 mb-6"
      >
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
          <input
            type="text"
            placeholder="Search plants..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-3 bg-white dark:bg-[#152016] border border-[#E8F5E9] dark:border-[#1E3320] focus:border-[#66BB6A] text-[#1C2B1D] dark:text-[#E8F5E9] placeholder-[#9CA3AF] rounded-xl text-sm outline-none transition-colors"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
          />
        </div>
        <div className="flex gap-2">
          {filterOptions.map(opt => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              className={`px-4 py-2.5 rounded-xl text-sm whitespace-nowrap transition-all ${
                filter === opt.value
                  ? 'bg-[#2E7D32] text-white'
                  : 'bg-white dark:bg-[#152016] text-[#6B7280] dark:text-[#9CA3AF] border border-[#E8F5E9] dark:border-[#1E3320] hover:border-[#A5D6A7]'
              }`}
              style={{ fontWeight: filter === opt.value ? 600 : 400 }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Plant Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <Leaf size={48} className="text-[#A5D6A7] mx-auto mb-4" />
          <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-2" style={{ fontWeight: 600 }}>No plants found</h3>
          <p className="text-[#9CA3AF]">Try a different search or filter</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((plant, i) => (
            <motion.div
              key={plant.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <PlantCard plant={plant} showHealth />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
