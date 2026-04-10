import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Bell, Moon, Globe, Droplets, Leaf, Shield, Mail,
  ChevronRight, User, MapPin, Camera
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

function ToggleSwitch({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
        checked ? 'bg-[#2E7D32]' : 'bg-[#D1D5DB] dark:bg-[#374151]'
      }`}
    >
      <motion.div
        animate={{ x: checked ? 20 : 2 }}
        transition={{ duration: 0.2 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-white"
        style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }}
      />
    </button>
  );
}

export default function Settings() {
  const { isDark, toggleTheme } = useTheme();
  const [settings, setSettings] = useState({
    wateringAlerts: true,
    fertilizerAlerts: true,
    weeklyReport: false,
    weatherSync: true,
    communityUpdates: false,
    celsius: true,
  });

  const toggle = (key: keyof typeof settings) =>
    setSettings(s => ({ ...s, [key]: !s[key] }));

  const settingSections = [
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        { key: 'wateringAlerts', label: 'Watering Reminders', desc: 'Get notified when plants need water' },
        { key: 'fertilizerAlerts', label: 'Fertilizer Reminders', desc: 'Monthly fertilizing notifications' },
        { key: 'weeklyReport', label: 'Weekly Report', desc: 'Garden summary every Sunday' },
        { key: 'communityUpdates', label: 'Community Updates', desc: 'Tips from fellow gardeners' },
      ],
    },
    {
      title: 'Preferences',
      icon: Globe,
      items: [
        { key: 'weatherSync', label: 'Weather Sync', desc: 'Adapt care to local weather' },
        { key: 'celsius', label: 'Use Celsius', desc: 'Temperature unit preference' },
      ],
    },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-2xl font-[Poppins]">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 700, fontSize: '1.4rem' }}>Settings</h1>
        <p className="text-sm text-[#9CA3AF]">Manage your account and preferences</p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-[#152016] rounded-2xl p-6 border border-[#E8F5E9] dark:border-[#1E3320] mb-5"
        style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
      >
        <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-4" style={{ fontWeight: 600 }}>
          <User size={16} className="inline mr-2 text-[#2E7D32]" />Profile
        </h3>
        <div className="flex items-center gap-4 mb-5">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#A5D6A7] to-[#2E7D32] flex items-center justify-center">
              <User size={28} className="text-white" />
            </div>
            <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#2E7D32] rounded-full flex items-center justify-center">
              <Camera size={10} className="text-white" />
            </button>
          </div>
          <div>
            <p className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>Priya Sharma</p>
            <p className="text-sm text-[#9CA3AF]">priya@email.com</p>
            <div className="flex items-center gap-1 mt-1">
              <MapPin size={12} className="text-[#66BB6A]" />
              <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Chennai, Tamil Nadu</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Full Name', value: 'Priya Sharma' },
            { label: 'City', value: 'Chennai' },
            { label: 'Email', value: 'priya@email.com' },
            { label: 'Joined', value: 'January 2026' },
          ].map(f => (
            <div key={f.label}>
              <label className="text-xs text-[#9CA3AF] mb-1 block">{f.label}</label>
              <input
                defaultValue={f.value}
                className="w-full px-3 py-2.5 bg-[#F4F9F4] dark:bg-[#0D1F0E] border border-[#E8F5E9] dark:border-[#1A3A1B] focus:border-[#66BB6A] text-[#1C2B1D] dark:text-[#E8F5E9] rounded-xl text-sm outline-none transition-colors"
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Dark Mode Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white dark:bg-[#152016] rounded-2xl p-5 border border-[#E8F5E9] dark:border-[#1E3320] mb-5"
        style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1C2B1D] dark:bg-[#E8F5E9] flex items-center justify-center">
              <Moon size={18} className="text-white dark:text-[#1C2B1D]" />
            </div>
            <div>
              <p className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>Dark Mode</p>
              <p className="text-xs text-[#9CA3AF]">{isDark ? 'Currently dark theme' : 'Currently light theme'}</p>
            </div>
          </div>
          <ToggleSwitch checked={isDark} onChange={toggleTheme} />
        </div>
      </motion.div>

      {/* Setting Sections */}
      {settingSections.map((section, si) => (
        <motion.div
          key={section.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 + si * 0.05 }}
          className="bg-white dark:bg-[#152016] rounded-2xl border border-[#E8F5E9] dark:border-[#1E3320] mb-5 overflow-hidden"
          style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
        >
          <div className="px-5 py-4 border-b border-[#E8F5E9] dark:border-[#1E3320] flex items-center gap-2">
            <section.icon size={16} className="text-[#2E7D32]" />
            <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>{section.title}</h3>
          </div>
          <div className="divide-y divide-[#E8F5E9] dark:divide-[#1E3320]">
            {section.items.map(item => (
              <div key={item.key} className="flex items-center justify-between px-5 py-4">
                <div>
                  <p className="text-sm text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 500 }}>{item.label}</p>
                  <p className="text-xs text-[#9CA3AF]">{item.desc}</p>
                </div>
                <ToggleSwitch
                  checked={settings[item.key as keyof typeof settings]}
                  onChange={() => toggle(item.key as keyof typeof settings)}
                />
              </div>
            ))}
          </div>
        </motion.div>
      ))}

      {/* Save Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white py-4 rounded-xl transition-colors"
        style={{ fontWeight: 600 }}
      >
        Save Changes
      </motion.button>
    </div>
  );
}
