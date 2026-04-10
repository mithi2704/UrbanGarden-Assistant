import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import {
  Droplets, Sun, Leaf, Plus, Bell, TrendingUp, ChevronRight,
  Calendar, CheckCircle, AlertCircle, Clock
} from 'lucide-react';
import { plantsData, weeklyChartData, healthDistribution, reminders } from '../data/plants';
import { PlantCard } from '../components/PlantCard';
import { useTheme } from '../context/ThemeContext';

const statCards = [
  {
    label: 'Total Plants',
    value: '8',
    change: '+2 this month',
    icon: Leaf,
    color: '#2E7D32',
    bg: '#E8F5E9',
    darkBg: '#1A3A1B',
  },
  {
    label: 'Water Today',
    value: '3',
    change: '2 done · 1 pending',
    icon: Droplets,
    color: '#1976D2',
    bg: '#E3F2FD',
    darkBg: '#0D1F2D',
  },
  {
    label: 'Avg Health',
    value: '87%',
    change: '↑ 5% this week',
    icon: TrendingUp,
    color: '#388E3C',
    bg: '#F1F8E9',
    darkBg: '#1A2E0D',
  },
  {
    label: 'Reminders',
    value: '5',
    change: '2 urgent today',
    icon: Bell,
    color: '#F57C00',
    bg: '#FFF3E0',
    darkBg: '#2A1800',
  },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-[#1A2F1B] rounded-xl p-3 border border-[#E8F5E9] dark:border-[#1E3320]" style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
        <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1" style={{ fontWeight: 600 }}>{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="capitalize text-[#374151] dark:text-[#D1FAE5]">{p.name}: <strong>{p.value}</strong></span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const myPlants = plantsData.slice(0, 6);
  const urgentPlants = plantsData.filter(p => p.nextWatering === 'Today' || p.nextWatering === 'Tomorrow');

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Greeting Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-3xl overflow-hidden p-6 md:p-8"
        style={{ background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 60%, #388E3C 100%)', boxShadow: '0 8px 32px rgba(46,125,50,0.25)' }}
      >
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-[#A5D6A7] text-sm mb-1" style={{ fontWeight: 500 }}>Good Morning 🌤️</p>
            <h1 className="text-white mb-2" style={{ fontWeight: 700, fontSize: '1.6rem' }}>Your plants are thriving! 🌿</h1>
            <p className="text-white/70">Chennai is sunny today · 34°C · Perfect for outdoor plants</p>
          </div>
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/dashboard/add-plant')}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 text-white px-5 py-3 rounded-xl transition-colors"
              style={{ fontWeight: 600 }}
            >
              <Plus size={16} /> Add Plant
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/recommendations')}
              className="flex items-center gap-2 bg-white text-[#2E7D32] px-5 py-3 rounded-xl hover:bg-[#E8F5E9] transition-colors"
              style={{ fontWeight: 600 }}
            >
              <Leaf size={16} /> Explore Plants
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -3 }}
            className="bg-white dark:bg-[#152016] rounded-2xl p-5 border border-[#E8F5E9] dark:border-[#1E3320]"
            style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: isDark ? stat.darkBg : stat.bg }}>
                <stat.icon size={18} style={{ color: stat.color }} />
              </div>
            </div>
            <p className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 700, fontSize: '1.6rem' }}>{stat.value}</p>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5" style={{ fontWeight: 500 }}>{stat.label}</p>
            <p className="text-xs text-[#66BB6A] dark:text-[#4CAF50] mt-1">{stat.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Area Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white dark:bg-[#152016] rounded-2xl p-6 border border-[#E8F5E9] dark:border-[#1E3320]"
          style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>Weekly Care Activity</h3>
              <p className="text-xs text-[#9CA3AF] mt-0.5">Apr 4 – Apr 10, 2026</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-[#9CA3AF]">
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-[#66BB6A]" /> Watered</div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-[#A5D6A7]" /> Fertilized</div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-[#795548]" /> Pruned</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weeklyChartData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="gradWater" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#66BB6A" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#66BB6A" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradFert" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A5D6A7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#A5D6A7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1E3320' : '#F0F7F0'} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: isDark ? '#9CA3AF' : '#6B7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: isDark ? '#9CA3AF' : '#6B7280' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="watered" stroke="#66BB6A" strokeWidth={2.5} fill="url(#gradWater)" dot={{ fill: '#66BB6A', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
              <Area type="monotone" dataKey="fertilized" stroke="#A5D6A7" strokeWidth={2} fill="url(#gradFert)" dot={{ fill: '#A5D6A7', strokeWidth: 2, r: 3 }} />
              <Area type="monotone" dataKey="pruned" stroke="#795548" strokeWidth={2} fill="none" strokeDasharray="5 3" dot={{ fill: '#795548', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart - Health Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white dark:bg-[#152016] rounded-2xl p-6 border border-[#E8F5E9] dark:border-[#1E3320]"
          style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
        >
          <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-1" style={{ fontWeight: 600 }}>Plant Health</h3>
          <p className="text-xs text-[#9CA3AF] mb-4">8 total plants</p>
          <div className="flex justify-center">
            <PieChart width={160} height={160}>
              <Pie data={healthDistribution} cx={75} cy={75} innerRadius={45} outerRadius={75} paddingAngle={4} dataKey="value">
                {healthDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value, name) => [`${value} plants`, name]} />
            </PieChart>
          </div>
          <div className="space-y-2 mt-2">
            {healthDistribution.map(d => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{d.name}</span>
                </div>
                <span className="text-xs text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>{d.value} plants</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* My Plants + Reminders */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* My Plants */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600, fontSize: '1.1rem' }}>My Plants</h3>
            <button className="flex items-center gap-1 text-sm text-[#2E7D32] dark:text-[#66BB6A] hover:underline" style={{ fontWeight: 500 }}>
              View all <ChevronRight size={14} />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {myPlants.slice(0, 4).map(plant => (
              <PlantCard key={plant.id} plant={plant} showHealth />
            ))}
          </div>
        </motion.div>

        {/* Reminders & Upcoming */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="space-y-4"
        >
          {/* Urgent Actions */}
          <div className="bg-white dark:bg-[#152016] rounded-2xl p-5 border border-[#E8F5E9] dark:border-[#1E3320]"
            style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>Upcoming Reminders</h3>
              <span className="text-xs bg-[#FFEBEE] text-[#E53935] px-2 py-0.5 rounded-full" style={{ fontWeight: 600 }}>2 urgent</span>
            </div>
            <div className="space-y-2">
              {reminders.map(r => (
                <div key={r.id} className={`flex items-center gap-3 p-3 rounded-xl ${r.urgent ? 'bg-[#FFF8E1] dark:bg-[#2A1E00] border border-[#FFE082] dark:border-[#6A4D00]' : 'bg-[#F4F9F4] dark:bg-[#0D1F0E]'}`}>
                  <span className="text-lg">{r.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#1C2B1D] dark:text-[#E8F5E9] truncate" style={{ fontWeight: 500 }}>{r.plant}</p>
                    <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{r.action} · {r.time}</p>
                  </div>
                  {r.urgent ? (
                    <AlertCircle size={14} className="text-[#FFA726] flex-shrink-0" />
                  ) : (
                    <Clock size={14} className="text-[#9CA3AF] flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Watering Alert */}
          {urgentPlants.length > 0 && (
            <div className="bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB] dark:from-[#0D1F2D] dark:to-[#0D2030] rounded-2xl p-5 border border-[#90CAF9]/30">
              <div className="flex items-center gap-2 mb-3">
                <Droplets size={18} className="text-[#1976D2]" />
                <h4 className="text-[#1565C0] dark:text-[#64B5F6]" style={{ fontWeight: 600 }}>Water Alert!</h4>
              </div>
              <p className="text-sm text-[#1976D2]/80 dark:text-[#90CAF9] mb-3">
                {urgentPlants.length} plant{urgentPlants.length > 1 ? 's' : ''} need{urgentPlants.length === 1 ? 's' : ''} watering soon
              </p>
              {urgentPlants.slice(0, 2).map(p => (
                <div key={p.id} className="flex items-center gap-2 mb-1">
                  <CheckCircle size={12} className="text-[#1976D2]" />
                  <span className="text-xs text-[#1565C0] dark:text-[#90CAF9]">{p.name} — {p.nextWatering}</span>
                </div>
              ))}
            </div>
          )}

          {/* Add Plant CTA */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/dashboard/add-plant')}
            className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-[#A5D6A7] dark:border-[#1E4020] text-[#2E7D32] dark:text-[#66BB6A] rounded-2xl py-4 hover:bg-[#E8F5E9] dark:hover:bg-[#1A3A1B] transition-colors"
            style={{ fontWeight: 600 }}
          >
            <Plus size={18} /> Add New Plant
          </motion.button>
        </motion.div>
      </div>

      {/* Monthly Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white dark:bg-[#152016] rounded-2xl p-6 border border-[#E8F5E9] dark:border-[#1E3320]"
        style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>Garden Growth</h3>
            <p className="text-xs text-[#9CA3AF] mt-0.5">Plants added each month in 2026</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#66BB6A]" style={{ fontWeight: 600 }}>
            <TrendingUp size={14} /> Growing collection
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={[
            { month: 'Jan', plants: 4 },
            { month: 'Feb', plants: 5 },
            { month: 'Mar', plants: 7 },
            { month: 'Apr', plants: 8 },
          ]} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1E3320' : '#F0F7F0'} vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: isDark ? '#9CA3AF' : '#6B7280' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: isDark ? '#9CA3AF' : '#6B7280' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="plants" fill="#66BB6A" radius={[6, 6, 0, 0]} maxBarSize={48}>
              {[4, 5, 7, 8].map((_, i) => (
                <Cell key={i} fill={i === 3 ? '#2E7D32' : '#A5D6A7'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
