import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Github, Mail, ChevronDown, ChevronRight, Check, Edit3, X, Save, Sparkles, ShieldCheck } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { useAuth } from '../context/AuthContext';
import { useProfile, ProfileData } from '../context/ProfileContext';

const STATUS_PRESETS: { text: string; type: ProfileData['statusType']; colorClass: string; dotClass: string }[] = [
  { text: '正在寻找实习机会', type: 'internship', colorClass: 'bg-indigo-50 border-indigo-100 text-indigo-600', dotClass: 'bg-indigo-500' },
  { text: '正在寻找全职工作', type: 'fulltime', colorClass: 'bg-emerald-50 border-emerald-100 text-emerald-600', dotClass: 'bg-emerald-500' },
  { text: '实习中 · 开放交流', type: 'working', colorClass: 'bg-purple-50 border-purple-100 text-purple-600', dotClass: 'bg-purple-500' },
  { text: '在校学习 · 科研中', type: 'school', colorClass: 'bg-amber-50 border-amber-100 text-amber-600', dotClass: 'bg-amber-500' },
  { text: '随时可入职 (2026届)', type: 'ready', colorClass: 'bg-blue-50 border-blue-100 text-blue-600', dotClass: 'bg-blue-500' },
  { text: '开放项目合作与咨询', type: 'open', colorClass: 'bg-rose-50 border-rose-100 text-rose-600', dotClass: 'bg-rose-500' },
];

export default function Hero() {
  const { isAdmin } = useAuth();
  const { profile, updateStatus, updateHero } = useProfile();

  const [isStatusMenuOpen, setIsStatusMenuOpen] = useState(false);
  const [customStatusInput, setCustomStatusInput] = useState('');
  const [isCustomEditing, setIsCustomEditing] = useState(false);

  // Hero Edit modal state
  const [isHeroModalOpen, setIsHeroModalOpen] = useState(false);
  const [heroForm, setHeroForm] = useState({
    heroGreeting: profile.heroGreeting,
    heroTitle: profile.heroTitle,
    heroBio: profile.heroBio,
    stat1Value: profile.heroStats[0]?.value || '3+',
    stat1Label: profile.heroStats[0]?.label || '实习经历',
    stat2Value: profile.heroStats[1]?.value || '2+',
    stat2Label: profile.heroStats[1]?.label || 'AI 落地项目',
  });

  const statusDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(event.target as Node)) {
        setIsStatusMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectStatus = (text: string, type: ProfileData['statusType']) => {
    updateStatus(text, type);
    setIsStatusMenuOpen(false);
    setIsCustomEditing(false);
  };

  const handleCustomStatusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customStatusInput.trim()) {
      updateStatus(customStatusInput.trim(), 'custom');
      setIsStatusMenuOpen(false);
      setIsCustomEditing(false);
      setCustomStatusInput('');
    }
  };

  const handleSaveHero = (e: React.FormEvent) => {
    e.preventDefault();
    updateHero({
      heroGreeting: heroForm.heroGreeting,
      heroTitle: heroForm.heroTitle,
      heroBio: heroForm.heroBio,
      heroStats: [
        { value: heroForm.stat1Value, label: heroForm.stat1Label },
        { value: heroForm.stat2Value, label: heroForm.stat2Label }
      ]
    });
    setIsHeroModalOpen(false);
  };

  const currentPreset = STATUS_PRESETS.find(p => p.text === profile.statusText) || {
    text: profile.statusText,
    type: 'custom' as const,
    colorClass: 'bg-indigo-50 border-indigo-100 text-indigo-600',
    dotClass: 'bg-indigo-500'
  };

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-transparent">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-3xl opacity-30" 
        />
        <motion.div 
          animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-blue-50 rounded-full blur-3xl opacity-20" 
        />
      </div>

      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Status Badge + Admin Dropdown */}
            <div className="relative inline-block mb-6" ref={statusDropdownRef}>
              {isAdmin ? (
                <button
                  onClick={() => setIsStatusMenuOpen(!isStatusMenuOpen)}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer group ${currentPreset.colorClass}`}
                >
                  <span className="relative flex h-2 w-2">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${currentPreset.dotClass}`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${currentPreset.dotClass}`}></span>
                  </span>
                  <span>{profile.statusText}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isStatusMenuOpen ? 'rotate-180' : ''}`} />
                  <span className="text-[10px] bg-white/80 px-1.5 py-0.5 rounded text-indigo-700 font-extrabold ml-0.5 border border-indigo-200">
                    管理员切换
                  </span>
                </button>
              ) : (
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider ${currentPreset.colorClass}`}>
                  <span className="relative flex h-2 w-2">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${currentPreset.dotClass}`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${currentPreset.dotClass}`}></span>
                  </span>
                  {profile.statusText}
                </div>
              )}

              {/* Status Dropdown Menu (Admin Only) */}
              <AnimatePresence>
                {isAdmin && isStatusMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 z-50 text-slate-800"
                  >
                    <div className="px-3 py-2 border-b border-slate-100 mb-1 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                        选择或修改当前状态
                      </span>
                      <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-1.5 py-0.5 rounded">
                        实时生效
                      </span>
                    </div>

                    <div className="space-y-1">
                      {STATUS_PRESETS.map((preset) => {
                        const isSelected = profile.statusText === preset.text;
                        return (
                          <button
                            key={preset.text}
                            onClick={() => handleSelectStatus(preset.text, preset.type)}
                            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-xl transition-all ${
                              isSelected
                                ? 'bg-indigo-50 text-indigo-700 font-bold'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${preset.dotClass}`} />
                              <span>{preset.text}</span>
                            </div>
                            {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Custom Input Option */}
                    <div className="mt-2 pt-2 border-t border-slate-100">
                      {isCustomEditing ? (
                        <form onSubmit={handleCustomStatusSubmit} className="flex items-center gap-1.5 px-1">
                          <input
                            type="text"
                            autoFocus
                            placeholder="输入自定义状态..."
                            value={customStatusInput}
                            onChange={(e) => setCustomStatusInput(e.target.value)}
                            className="flex-1 px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          />
                          <button
                            type="submit"
                            className="p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsCustomEditing(false)}
                            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </form>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setIsCustomEditing(true);
                            setCustomStatusInput(profile.statusText);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          自定义输入状态文字...
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="relative group/title">
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 font-sans">
                {profile.heroGreeting} <span className="text-indigo-600">{profile.heroTitle}</span>.
              </h1>
              
              <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
                {profile.heroBio}
              </p>

              {isAdmin && (
                <button
                  onClick={() => {
                    setHeroForm({
                      heroGreeting: profile.heroGreeting,
                      heroTitle: profile.heroTitle,
                      heroBio: profile.heroBio,
                      stat1Value: profile.heroStats[0]?.value || '3+',
                      stat1Label: profile.heroStats[0]?.label || '实习经历',
                      stat2Value: profile.heroStats[1]?.value || '2+',
                      stat2Label: profile.heroStats[1]?.label || 'AI 落地项目',
                    });
                    setIsHeroModalOpen(true);
                  }}
                  className="mb-6 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 text-xs font-bold transition-colors border border-indigo-200"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  编辑首页问候与文案
                </button>
              )}
            </div>
            
            <div className="flex flex-wrap gap-4">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-colors shadow-sm"
              >
                查看我的项目
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="mailto:eren9523@foxmail.com"
                className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-sm"
              >
                联系我
                <Mail className="w-5 h-5" />
              </motion.a>
            </div>

            <div className="mt-12 flex items-center gap-8 border-t border-slate-100 pt-8">
              {profile.heroStats.map((stat, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <div className="w-px h-10 bg-slate-200" />}
                  <div>
                    <h4 className="text-3xl font-extrabold text-slate-900">{stat.value}</h4>
                    <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white group">
              <SafeImage 
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000" 
                fallbackSrc="/logo-alt.png"
                alt="Workspace & Profile" 
                className="w-full aspect-[4/5] object-cover group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-indigo-600/10 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500"></div>
              
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur-md rounded-xl border border-white/20 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-600 text-white rounded-lg">
                    <ChevronRight className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">MAIN PURSUIT</h5>
                    <p className="text-xs text-slate-500 font-medium">Growth & AI Products</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Background decorative blob */}
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-2xl opacity-10 -z-10 group-hover:opacity-20 transition-opacity"></div>
          </motion.div>
        </div>
      </div>

      {/* Hero Edit Modal (Admin Only) */}
      <AnimatePresence>
        {isAdmin && isHeroModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-indigo-600" />
                  编辑首页文案与数据
                </h3>
                <button
                  onClick={() => setIsHeroModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveHero} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">问候语</label>
                    <input
                      type="text"
                      value={heroForm.heroGreeting}
                      onChange={(e) => setHeroForm({ ...heroForm, heroGreeting: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">姓名/主标题</label>
                    <input
                      type="text"
                      value={heroForm.heroTitle}
                      onChange={(e) => setHeroForm({ ...heroForm, heroTitle: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">个人简要介绍</label>
                  <textarea
                    rows={4}
                    value={heroForm.heroBio}
                    onChange={(e) => setHeroForm({ ...heroForm, heroBio: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">数据项 1</label>
                    <input
                      type="text"
                      placeholder="值 (如 3+)"
                      value={heroForm.stat1Value}
                      onChange={(e) => setHeroForm({ ...heroForm, stat1Value: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm mb-1.5"
                    />
                    <input
                      type="text"
                      placeholder="说明 (如 实习经历)"
                      value={heroForm.stat1Label}
                      onChange={(e) => setHeroForm({ ...heroForm, stat1Label: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">数据项 2</label>
                    <input
                      type="text"
                      placeholder="值 (如 2+)"
                      value={heroForm.stat2Value}
                      onChange={(e) => setHeroForm({ ...heroForm, stat2Value: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm mb-1.5"
                    />
                    <input
                      type="text"
                      placeholder="说明 (如 AI 落地项目)"
                      value={heroForm.stat2Label}
                      onChange={(e) => setHeroForm({ ...heroForm, stat2Label: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsHeroModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    保存修改
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
