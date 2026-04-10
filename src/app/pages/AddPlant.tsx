import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  Upload, Camera, X, CheckCircle, Leaf, ChevronDown,
  Droplets, Sun, Wind, AlertCircle, ArrowLeft, Sparkles
} from 'lucide-react';

const spaceOptions = ['Balcony', 'Indoor', 'Terrace', 'Rooftop', 'Windowsill'];
const sunlightOptions = ['Low Light', 'Partial Sun', 'Full Sun'];
const careLevelOptions = ['Easy', 'Medium', 'Hard'];
const waterFreqOptions = ['Daily', 'Every 2–3 days', 'Weekly', 'Every 10 days', 'Every 2 weeks', 'Monthly'];

export default function AddPlant() {
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: '',
    scientificName: '',
    location: '',
    space: '',
    sunlight: '',
    careLevel: '',
    waterFreq: '',
    notes: '',
  });

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = e => {
      setPreview(e.target?.result as string);
      setAnalyzing(true);
      setTimeout(() => {
        setAnalyzing(false);
        setAnalyzed(true);
        setForm(f => ({
          ...f,
          name: 'Monstera Deliciosa',
          scientificName: 'Monstera deliciosa',
          careLevel: 'Easy',
          sunlight: 'Partial Sun',
          waterFreq: 'Weekly',
        }));
      }, 2000);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate('/dashboard'), 2500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 font-[Poppins]">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6 }}
            className="w-24 h-24 bg-[#E8F5E9] dark:bg-[#1A3A1B] rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle size={48} className="text-[#2E7D32]" />
          </motion.div>
          <h2 className="text-2xl text-[#1C2B1D] dark:text-[#E8F5E9] mb-2" style={{ fontWeight: 700 }}>Plant Added! 🌿</h2>
          <p className="text-[#6B7280] dark:text-[#9CA3AF]">
            {form.name || 'Your plant'} has been added to your garden
          </p>
          <p className="text-sm text-[#9CA3AF] mt-2">Redirecting to dashboard...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-[Poppins] p-4 md:p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4 mb-8"
      >
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-xl bg-white dark:bg-[#152016] border border-[#E8F5E9] dark:border-[#1E3320] flex items-center justify-center text-[#6B7280] hover:text-[#2E7D32] transition-colors"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 700, fontSize: '1.4rem' }}>Add New Plant</h1>
          <p className="text-sm text-[#9CA3AF]">Upload a photo or fill in the details manually</p>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Left Column - Upload */}
            <div className="space-y-5">
              {/* Upload Zone */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-[#152016] rounded-2xl border border-[#E8F5E9] dark:border-[#1E3320] p-6"
                style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
              >
                <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-4" style={{ fontWeight: 600 }}>
                  Plant Photo {analyzed && <span className="text-xs text-[#2E7D32] bg-[#E8F5E9] px-2 py-0.5 rounded-full ml-2">AI Analyzed ✓</span>}
                </h3>

                {!preview ? (
                  <div
                    onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    onClick={() => fileRef.current?.click()}
                    className={`relative h-56 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all ${
                      dragOver
                        ? 'border-[#2E7D32] bg-[#E8F5E9] dark:bg-[#1A3A1B]'
                        : 'border-[#A5D6A7] dark:border-[#1E4020] hover:border-[#2E7D32] hover:bg-[#F4F9F4] dark:hover:bg-[#0D1F0E]'
                    }`}
                  >
                    <motion.div animate={dragOver ? { scale: 1.1 } : { scale: 1 }}>
                      <div className="w-16 h-16 rounded-2xl bg-[#E8F5E9] dark:bg-[#1A3A1B] flex items-center justify-center mb-4">
                        <Upload size={28} className="text-[#2E7D32]" />
                      </div>
                    </motion.div>
                    <p className="text-[#374151] dark:text-[#D1FAE5]" style={{ fontWeight: 600 }}>Drop your plant photo here</p>
                    <p className="text-sm text-[#9CA3AF] mt-1">or click to browse</p>
                    <p className="text-xs text-[#C4CDD5] mt-2">PNG, JPG, WEBP up to 10MB</p>
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
                      className="hidden"
                    />
                  </div>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden h-56">
                    <img src={preview} alt="Plant preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <button
                      type="button"
                      onClick={() => { setPreview(null); setFileName(''); setAnalyzed(false); setAnalyzing(false); }}
                      className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center text-[#374151] hover:bg-white transition-colors"
                    >
                      <X size={16} />
                    </button>
                    <AnimatePresence>
                      {analyzing && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 bg-black/50 flex items-center justify-center"
                        >
                          <div className="text-center">
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              className="w-10 h-10 mx-auto mb-3"
                            >
                              <Sparkles size={40} className="text-[#66BB6A]" />
                            </motion.div>
                            <p className="text-white" style={{ fontWeight: 600 }}>AI Analyzing...</p>
                            <p className="text-white/70 text-sm">Identifying your plant</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {analyzed && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute bottom-3 left-3 right-3"
                      >
                        <div className="bg-white/90 dark:bg-[#152016]/90 backdrop-blur-sm rounded-xl p-3 flex items-center gap-2">
                          <CheckCircle size={16} className="text-[#2E7D32]" />
                          <div>
                            <p className="text-xs text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>Plant Identified!</p>
                            <p className="text-xs text-[#6B7280]">Monstera Deliciosa · 94% match</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-[#A5D6A7] dark:border-[#1E4020] text-[#2E7D32] dark:text-[#66BB6A] rounded-xl text-sm hover:bg-[#E8F5E9] dark:hover:bg-[#1A3A1B] transition-colors"
                    style={{ fontWeight: 500 }}
                  >
                    <Upload size={14} /> Upload Photo
                  </button>
                  <button
                    type="button"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-[#A5D6A7] dark:border-[#1E4020] text-[#2E7D32] dark:text-[#66BB6A] rounded-xl text-sm hover:bg-[#E8F5E9] dark:hover:bg-[#1A3A1B] transition-colors"
                    style={{ fontWeight: 500 }}
                  >
                    <Camera size={14} /> Take Photo
                  </button>
                </div>

                {/* AI Info */}
                <div className="mt-4 flex items-start gap-3 p-3 bg-[#F4F9F4] dark:bg-[#0D1F0E] rounded-xl">
                  <AlertCircle size={14} className="text-[#2E7D32] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">
                    Our AI can identify 500+ plant species and detect common diseases. Upload a clear photo for best results.
                  </p>
                </div>
              </motion.div>

              {/* Plant Preview Card (after fill) */}
              {(form.name || analyzed) && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white dark:bg-[#152016] rounded-2xl border border-[#E8F5E9] dark:border-[#1E3320] p-5"
                  style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
                >
                  <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9] mb-4" style={{ fontWeight: 600 }}>Preview</h3>
                  <div className="flex gap-4">
                    {preview && (
                      <img src={preview} alt="preview" className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>{form.name || 'Plant Name'}</p>
                      <p className="text-xs text-[#9CA3AF] italic mb-2">{form.scientificName || 'Scientific name'}</p>
                      <div className="flex flex-wrap gap-2">
                        {form.space && (
                          <span className="text-xs px-2 py-0.5 bg-[#E8F5E9] dark:bg-[#1A3A1B] text-[#2E7D32] dark:text-[#81C784] rounded-full">{form.space}</span>
                        )}
                        {form.sunlight && (
                          <span className="text-xs px-2 py-0.5 bg-[#FFF3E0] text-[#E65100] rounded-full">{form.sunlight}</span>
                        )}
                        {form.careLevel && (
                          <span className="text-xs px-2 py-0.5 bg-[#F3E5F5] text-[#6A1B9A] rounded-full">{form.careLevel}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {form.waterFreq && (
                      <div className="flex items-center gap-1.5 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                        <Droplets size={12} className="text-[#42A5F5]" /> {form.waterFreq}
                      </div>
                    )}
                    {form.sunlight && (
                      <div className="flex items-center gap-1.5 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                        <Sun size={12} className="text-[#FFA726]" /> {form.sunlight}
                      </div>
                    )}
                    {form.space && (
                      <div className="flex items-center gap-1.5 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                        <Wind size={12} className="text-[#66BB6A]" /> {form.space}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Right Column - Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white dark:bg-[#152016] rounded-2xl border border-[#E8F5E9] dark:border-[#1E3320] p-6 space-y-5"
              style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
            >
              <h3 className="text-[#1C2B1D] dark:text-[#E8F5E9]" style={{ fontWeight: 600 }}>Plant Details</h3>

              {/* Plant Name */}
              <div>
                <label className="block text-sm text-[#374151] dark:text-[#D1FAE5] mb-1.5" style={{ fontWeight: 500 }}>
                  Plant Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Monstera Deliciosa"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full px-4 py-3 bg-[#F4F9F4] dark:bg-[#0D1F0E] border border-[#E8F5E9] dark:border-[#1A3A1B] focus:border-[#66BB6A] text-[#1C2B1D] dark:text-[#E8F5E9] placeholder-[#C4CDD5] rounded-xl text-sm outline-none transition-colors"
                />
              </div>

              {/* Scientific Name */}
              <div>
                <label className="block text-sm text-[#374151] dark:text-[#D1FAE5] mb-1.5" style={{ fontWeight: 500 }}>
                  Scientific Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Monstera deliciosa"
                  value={form.scientificName}
                  onChange={e => setForm(f => ({ ...f, scientificName: e.target.value }))}
                  className="w-full px-4 py-3 bg-[#F4F9F4] dark:bg-[#0D1F0E] border border-[#E8F5E9] dark:border-[#1A3A1B] focus:border-[#66BB6A] text-[#1C2B1D] dark:text-[#E8F5E9] placeholder-[#C4CDD5] italic rounded-xl text-sm outline-none transition-colors"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm text-[#374151] dark:text-[#D1FAE5] mb-1.5" style={{ fontWeight: 500 }}>
                  Plant Location
                </label>
                <input
                  type="text"
                  placeholder="e.g. Living room, North balcony"
                  value={form.location}
                  onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                  className="w-full px-4 py-3 bg-[#F4F9F4] dark:bg-[#0D1F0E] border border-[#E8F5E9] dark:border-[#1A3A1B] focus:border-[#66BB6A] text-[#1C2B1D] dark:text-[#E8F5E9] placeholder-[#C4CDD5] rounded-xl text-sm outline-none transition-colors"
                />
              </div>

              {/* Space Type */}
              <div>
                <label className="block text-sm text-[#374151] dark:text-[#D1FAE5] mb-2" style={{ fontWeight: 500 }}>
                  Space Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {spaceOptions.slice(0, 3).map(opt => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, space: f.space === opt ? '' : opt }))}
                      className={`py-2 px-3 rounded-xl border text-xs transition-all ${
                        form.space === opt
                          ? 'border-[#2E7D32] bg-[#E8F5E9] dark:bg-[#1A3A1B] text-[#2E7D32] dark:text-[#66BB6A]'
                          : 'border-[#E8F5E9] dark:border-[#1E3320] text-[#6B7280] dark:text-[#9CA3AF] hover:border-[#A5D6A7]'
                      }`}
                      style={{ fontWeight: form.space === opt ? 600 : 400 }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sunlight & Care Level */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#374151] dark:text-[#D1FAE5] mb-1.5" style={{ fontWeight: 500 }}>
                    Sunlight ☀️
                  </label>
                  <div className="relative">
                    <select
                      value={form.sunlight}
                      onChange={e => setForm(f => ({ ...f, sunlight: e.target.value }))}
                      className="w-full appearance-none px-4 py-3 bg-[#F4F9F4] dark:bg-[#0D1F0E] border border-[#E8F5E9] dark:border-[#1A3A1B] focus:border-[#66BB6A] text-[#1C2B1D] dark:text-[#E8F5E9] rounded-xl text-sm outline-none transition-colors"
                    >
                      <option value="">Select</option>
                      {sunlightOptions.map(o => <option key={o}>{o}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-[#374151] dark:text-[#D1FAE5] mb-1.5" style={{ fontWeight: 500 }}>
                    Care Level 🌱
                  </label>
                  <div className="relative">
                    <select
                      value={form.careLevel}
                      onChange={e => setForm(f => ({ ...f, careLevel: e.target.value }))}
                      className="w-full appearance-none px-4 py-3 bg-[#F4F9F4] dark:bg-[#0D1F0E] border border-[#E8F5E9] dark:border-[#1A3A1B] focus:border-[#66BB6A] text-[#1C2B1D] dark:text-[#E8F5E9] rounded-xl text-sm outline-none transition-colors"
                    >
                      <option value="">Select</option>
                      {careLevelOptions.map(o => <option key={o}>{o}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Watering Frequency */}
              <div>
                <label className="block text-sm text-[#374151] dark:text-[#D1FAE5] mb-1.5" style={{ fontWeight: 500 }}>
                  Watering Frequency 💧
                </label>
                <div className="relative">
                  <select
                    value={form.waterFreq}
                    onChange={e => setForm(f => ({ ...f, waterFreq: e.target.value }))}
                    className="w-full appearance-none px-4 py-3 bg-[#F4F9F4] dark:bg-[#0D1F0E] border border-[#E8F5E9] dark:border-[#1A3A1B] focus:border-[#66BB6A] text-[#1C2B1D] dark:text-[#E8F5E9] rounded-xl text-sm outline-none transition-colors"
                  >
                    <option value="">Select frequency</option>
                    {waterFreqOptions.map(o => <option key={o}>{o}</option>)}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none" />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm text-[#374151] dark:text-[#D1FAE5] mb-1.5" style={{ fontWeight: 500 }}>
                  Notes (optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Any special notes about this plant..."
                  value={form.notes}
                  onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                  className="w-full px-4 py-3 bg-[#F4F9F4] dark:bg-[#0D1F0E] border border-[#E8F5E9] dark:border-[#1A3A1B] focus:border-[#66BB6A] text-[#1C2B1D] dark:text-[#E8F5E9] placeholder-[#C4CDD5] rounded-xl text-sm outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit */}
              <div className="flex gap-3 pt-2">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#2E7D32] hover:bg-[#1B5E20] text-white py-4 rounded-xl transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  <Leaf size={18} /> Add to My Garden
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate(-1)}
                  className="px-5 py-4 rounded-xl border border-[#E8F5E9] dark:border-[#1E3320] text-[#6B7280] dark:text-[#9CA3AF] hover:bg-[#F4F9F4] dark:hover:bg-[#0D1F0E] transition-colors"
                  style={{ fontWeight: 500 }}
                >
                  Cancel
                </motion.button>
              </div>
            </motion.div>
          </div>
        </form>
      </div>
    </div>
  );
}
