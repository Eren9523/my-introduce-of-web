import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { Mail, Github, Menu, X, LogIn, User, LogOut, ShieldCheck, ChevronDown, Sparkles, Cloud, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from './SafeImage';
import { useAuth } from '../context/AuthContext';
import { useProfile } from '../context/ProfileContext';

const navLinks = [
  { name: '个人项目', href: '#projects' },
  { name: '关于我', href: '#about' },
  { name: '实习经历', href: '#experience' },
  { name: '荣誉墙', href: '#honor-wall' },
  { name: '探索生活', href: '#life' },
  { name: '笔记本', href: '#notebook' }
];

export function Navbar() {
  const [active, setActive] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { user, isLoggedIn, isAdmin, openAuthModal, logout } = useAuth();
  const { isSyncing, lastSyncedAt } = useProfile();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
    const sections = navLinks.map(link => document.getElementById(link.href.slice(1)));
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const current = sections.find(el => {
        const rect = el?.getBoundingClientRect();
        return rect && rect.top <= 145 && rect.bottom > 145;
      });
      setActive(current ? '#' + current.id : '');
    };
    handleScroll();
    const resize = new ResizeObserver(handleScroll);
    sections.forEach(el => { if (el) resize.observe(el); });
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      resize.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header 
      className={`station-nav fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'bg-white/85 backdrop-blur-md border-b border-slate-200 py-3.5 shadow-sm' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 max-w-6xl flex justify-between items-center">
        {/* Brand */}
        <motion.a 
          href="#home" onClick={() => setIsMobileMenuOpen(false)}
          className="flex items-center gap-3 group"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm border border-slate-200/80 bg-white flex items-center justify-center p-0.5 group-hover:border-indigo-400 group-hover:shadow-md group-hover:shadow-indigo-100 transition-all duration-300">
            <SafeImage 
              src="/portfolio/logo.webp"
              fallbackSrc="/logo-alt.png"
              alt="企鹅站台 Logo" 
              className="w-full h-full object-cover rounded-lg"
              showFallbackPlaceholder={false}
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                企鹅站台
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium tracking-wider leading-none mt-0.5">
              Qiu Peng Space
            </span>
          </div>
        </motion.a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map(link => (
            <a 
              key={link.name} 
              href={link.href}
              aria-current={active === link.href ? 'location' : undefined}
              className="nav-item text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors"
            >
              {link.name}
            </a>
          ))}

          {/* Contact button */}
          <a 
            href="mailto:eren9523@foxmail.com"
            className="nav-mail px-3.5 py-1.5 bg-white/40 hover:bg-white/80 backdrop-blur-xl text-slate-700 hover:text-slate-900 text-xs font-bold rounded-full transition-all border border-white/60 hover:border-slate-300 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
          >
            联系我
          </a>

          {/* Auth Button / User Profile */}
          {isLoggedIn && user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className="flex items-center gap-2 pl-1.5 pr-3 py-1 bg-white/15 hover:bg-white/30 active:bg-white/40 backdrop-blur-xl border border-white/40 hover:border-white/70 text-slate-800 rounded-full text-xs font-semibold transition-all duration-200 shadow-[0_4px_20px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,0.7)] hover:shadow-md group"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-500 to-indigo-600 text-white flex items-center justify-center text-xs font-black shadow-xs ring-1 ring-white/60">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <span className="max-w-[100px] truncate text-slate-800 font-bold group-hover:text-indigo-600 transition-colors">
                  {user.username}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-transform duration-200 ${isUserDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {isUserDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2.5 w-60 bg-white/80 backdrop-blur-2xl rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.9)] border border-white/70 p-2.5 z-50 text-slate-800 ring-1 ring-black/5"
                  >
                    <div className="px-3 py-2.5 border-b border-slate-100/80 mb-1">
                      <p className="text-xs font-bold text-slate-900 truncate">{user.username}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-[10px] text-slate-400 font-medium">身份:</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${isAdmin ? 'bg-indigo-50/90 text-indigo-600 border border-indigo-200/70 shadow-xs' : 'bg-slate-100 text-slate-600'}`}>
                          {isAdmin ? '超级管理员 (可编辑全站)' : '普通用户'}
                        </span>
                      </div>
                      {isAdmin && (
                        <div className="flex items-center gap-1.5 mt-2 text-[10px] text-emerald-600 font-semibold bg-emerald-50/90 px-2 py-1 rounded-lg border border-emerald-100/80">
                          <Cloud className="w-3 h-3 text-emerald-500 shrink-0" />
                          <span>全站数据已直连云端数据库</span>
                        </div>
                      )}
                    </div>

                    <a
                      href="#notebook"
                      onClick={() => setIsUserDropdownOpen(false)}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/60 rounded-xl transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-indigo-500" />
                      前往网络笔记本
                    </a>

                    <Link
                      to="/chat"
                      onClick={() => setIsUserDropdownOpen(false)}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/60 rounded-xl transition-colors"
                    >
                      <User className="w-4 h-4 text-cyan-500" />
                      在线 Web Agent
                    </Link>

                    <button
                      onClick={() => {
                        logout();
                        setIsUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50/80 rounded-xl transition-colors mt-1"
                    >
                      <LogOut className="w-4 h-4 text-rose-500" />
                      退出登录
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openAuthModal('login')}
              className="nav-signin flex items-center gap-1.5 px-3.5 py-1.5 bg-white/15 hover:bg-white/35 backdrop-blur-xl border border-white/40 hover:border-white/70 text-slate-700 hover:text-indigo-600 text-xs font-bold rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,0.7)] transition-all duration-200"
            >
              <LogIn className="w-3.5 h-3.5 text-indigo-600" />
              登录
            </motion.button>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          {!isLoggedIn && (
            <button
              onClick={() => openAuthModal('login')}
              className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-sm"
            >
              登录
            </button>
          )}
          <button 
            aria-label={isMobileMenuOpen ? '关闭菜单' : '打开菜单'} aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-lg border-b border-slate-200 px-6 py-4 space-y-3"
          >
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 text-sm font-bold text-slate-700 hover:text-indigo-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              {isLoggedIn && user ? (
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-xs font-bold text-slate-900">{user.username}</span>
                    {isAdmin && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-600 font-bold">
                        管理员
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                    className="text-xs font-bold text-rose-600 hover:underline"
                  >
                    退出登录
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { openAuthModal('login'); setIsMobileMenuOpen(false); }}
                  className="w-full py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl shadow-sm"
                >
                  立即登录
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-indigo-600 origin-left"
        style={{ scaleX }}
      />
    </header>
  );
}

export default Navbar;
