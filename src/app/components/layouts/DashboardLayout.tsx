import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard, Leaf, Sparkles, Plus, Settings, Bell, Search,
  Moon, Sun, Menu, X, LogOut, ChevronDown, User
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
  { icon: Leaf, label: 'My Plants', to: '/dashboard/my-plants' },
  { icon: Sparkles, label: 'Recommendations', to: '/recommendations' },
  { icon: Plus, label: 'Add Plant', to: '/dashboard/add-plant' },
  { icon: Settings, label: 'Settings', to: '/dashboard/settings' },
];

function Sidebar({ onClose }: { onClose?: () => void }) {
  const navigate = useNavigate();
  return (
    <div className="h-full flex flex-col bg-[#1A4220] dark:bg-[#0D1F0E]" style={{ boxShadow: '4px 0 24px rgba(0,0,0,0.12)' }}>
      {/* Logo */}
      <div className="p-6 flex items-center justify-between flex-shrink-0">
        <button onClick={() => { navigate('/dashboard'); onClose?.(); }} className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#66BB6A] flex items-center justify-center">
            <Leaf size={18} className="text-white" />
          </div>
          <span className="text-white" style={{ fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-0.02em' }}>
            Urban<span className="text-[#A5D6A7]">Garden</span>
          </span>
        </button>
        {onClose && (
          <button onClick={onClose} className="text-white/60 hover:text-white lg:hidden">
            <X size={20} />
          </button>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/dashboard'}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-[#66BB6A] text-white shadow-lg shadow-green-900/30'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={18} className={isActive ? 'text-white' : 'text-white/60 group-hover:text-white transition-colors'} />
                <span style={{ fontWeight: isActive ? 600 : 400 }}>{label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Tip Card */}
      <div className="mx-3 mb-4 p-4 rounded-xl bg-white/10 border border-white/15 flex-shrink-0">
        <p className="text-[#A5D6A7] text-xs mb-1" style={{ fontWeight: 600 }}>Today's Tip 🌿</p>
        <p className="text-white/80 text-xs leading-relaxed">Your plants are thriving! Keep up the great care routine.</p>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#A5D6A7] to-[#66BB6A] flex items-center justify-center flex-shrink-0">
            <User size={16} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm truncate" style={{ fontWeight: 500 }}>Priya Sharma</p>
            <p className="text-white/50 text-xs truncate">Chennai, India</p>
          </div>
          <button
            onClick={() => { navigate('/'); }}
            className="text-white/50 hover:text-white transition-colors flex-shrink-0"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function DashboardLayout() {
  const { isDark, toggleTheme } = useTheme();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClick = () => { setNotifOpen(false); setProfileOpen(false); };
    if (notifOpen || profileOpen) {
      setTimeout(() => document.addEventListener('click', handleClick), 0);
      return () => document.removeEventListener('click', handleClick);
    }
  }, [notifOpen, profileOpen]);

  const notifications = [
    { id: 1, text: 'Your Monstera needs watering! 💧', time: '2 min ago', unread: true },
    { id: 2, text: 'Herb Garden is thriving 🌿', time: '1 hr ago', unread: true },
    { id: 3, text: 'Cherry Tomatoes fertilizer due', time: '3 hr ago', unread: false },
  ];

  return (
    <div className="h-screen flex overflow-hidden bg-[#F4F9F4] dark:bg-[#0A160B] font-[Poppins]">
      {/* Desktop Sidebar - always visible */}
      <div className="hidden lg:flex flex-col w-64 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="fixed top-0 left-0 h-full w-64 z-50 lg:hidden"
            >
              <Sidebar onClose={() => setMobileSidebarOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="flex-shrink-0 bg-white/90 dark:bg-[#0D1F0E]/90 backdrop-blur-md border-b border-[#E8F5E9] dark:border-[#1A3A1B] z-20">
          <div className="flex items-center gap-3 px-4 lg:px-6 h-16">
            {/* Hamburger (mobile) */}
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden w-9 h-9 rounded-xl bg-[#F0F7F0] dark:bg-[#1A2F1B] flex items-center justify-center text-[#2E7D32] dark:text-[#66BB6A] flex-shrink-0"
            >
              <Menu size={18} />
            </button>

            {/* Search */}
            <div className="flex-1 max-w-xs">
              <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                <input
                  type="text"
                  placeholder="Search plants..."
                  className="w-full pl-9 pr-4 py-2.5 text-sm bg-[#F0F7F0] dark:bg-[#1A2F1B] border border-transparent focus:border-[#66BB6A] text-[#1C2B1D] dark:text-[#E8F5E9] placeholder-[#9CA3AF] rounded-xl outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-xl bg-[#F0F7F0] dark:bg-[#1A2F1B] flex items-center justify-center text-[#2E7D32] dark:text-[#66BB6A] hover:scale-105 transition-transform"
                title={isDark ? 'Light Mode' : 'Dark Mode'}
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={e => { e.stopPropagation(); setNotifOpen(o => !o); setProfileOpen(false); }}
                  className="w-9 h-9 rounded-xl bg-[#F0F7F0] dark:bg-[#1A2F1B] flex items-center justify-center text-[#2E7D32] dark:text-[#66BB6A] relative"
                >
                  <Bell size={16} />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#EF5350] rounded-full border-2 border-white dark:border-[#1A2F1B]" />
                </button>
                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      onClick={e => e.stopPropagation()}
                      className="absolute right-0 top-12 w-76 bg-white dark:bg-[#152016] rounded-2xl border border-[#E8F5E9] dark:border-[#1E3320] z-50 overflow-hidden"
                      style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.15)', width: '300px' }}
                    >
                      <div className="p-4 border-b border-[#E8F5E9] dark:border-[#1E3320] flex items-center justify-between">
                        <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9] text-sm" style={{ fontWeight: 600 }}>Notifications</h3>
                        <span className="text-xs text-[#2E7D32] dark:text-[#66BB6A]" style={{ fontWeight: 500 }}>2 new</span>
                      </div>
                      {notifications.map(n => (
                        <div key={n.id} className={`p-4 border-b border-[#E8F5E9] dark:border-[#1E3320] flex gap-3 items-start ${n.unread ? 'bg-[#F0F7F0] dark:bg-[#1A2F1B]' : ''}`}>
                          {n.unread && <div className="w-2 h-2 rounded-full bg-[#66BB6A] mt-1.5 flex-shrink-0" />}
                          <div className={n.unread ? '' : 'ml-5'}>
                            <p className="text-sm text-[#1C2B1D] dark:text-[#E8F5E9]">{n.text}</p>
                            <p className="text-xs text-[#9CA3AF] mt-0.5">{n.time}</p>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Profile */}
              <div className="relative">
                <button
                  onClick={e => { e.stopPropagation(); setProfileOpen(o => !o); setNotifOpen(false); }}
                  className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-[#F0F7F0] dark:hover:bg-[#1A2F1B] transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#A5D6A7] to-[#2E7D32] flex items-center justify-center">
                    <User size={14} className="text-white" />
                  </div>
                  <ChevronDown size={14} className="text-[#6B7280]" />
                </button>
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      onClick={e => e.stopPropagation()}
                      className="absolute right-0 top-12 w-48 bg-white dark:bg-[#152016] rounded-2xl border border-[#E8F5E9] dark:border-[#1E3320] z-50 overflow-hidden"
                      style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                    >
                      <div className="p-3 border-b border-[#E8F5E9] dark:border-[#1E3320]">
                        <p className="text-sm text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>Priya Sharma</p>
                        <p className="text-xs text-[#9CA3AF]">priya@email.com</p>
                      </div>
                      <button
                        onClick={() => navigate('/dashboard/settings')}
                        className="w-full px-3 py-2.5 text-sm text-left text-[#374151] dark:text-[#D1FAE5] hover:bg-[#F0F7F0] dark:hover:bg-[#1A2F1B] transition-colors flex items-center gap-2"
                      >
                        <Settings size={14} /> Settings
                      </button>
                      <button
                        onClick={() => navigate('/')}
                        className="w-full px-3 py-2.5 text-sm text-left text-[#EF5350] hover:bg-[#FFF0F0] dark:hover:bg-[#2A0D0D] transition-colors flex items-center gap-2"
                      >
                        <LogOut size={14} /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
