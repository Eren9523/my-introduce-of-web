import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Award as AwardIcon, 
  ExternalLink, 
  Maximize2, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Eye, 
  Layers, 
  Grid, 
  Sparkles, 
  FileText, 
  BookOpen, 
  Check, 
  Copy, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw,
  ShieldCheck,
  Calendar,
  Building,
  Users,
  UserCheck,
  Columns
} from 'lucide-react';
import { 
  CERTIFICATES, 
  ODD_CERTIFICATES, 
  EVEN_CERTIFICATES, 
  CERTIFICATE_PAIRS, 
  CertificateItem, 
  CertificatePair,
  CertificateCategory
} from '../data/certificates';

// Individual Marquee Card for 3-row flowing mode
interface MarqueeCardProps {
  cert: CertificateItem;
  mousePos: { x: number; y: number } | null;
  containerRect: DOMRect | null;
  onSelect: (cert: CertificateItem) => void;
}

const MarqueeCard: React.FC<MarqueeCardProps> = ({
  cert,
  mousePos,
  containerRect,
  onSelect
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [zIndex, setZIndex] = useState(10);
  const [isDirectHover, setIsDirectHover] = useState(false);

  useEffect(() => {
    if (!mousePos || !containerRect || !cardRef.current) {
      setScale(1);
      setZIndex(10);
      return;
    }

    const cardRect = cardRef.current.getBoundingClientRect();
    const cardCenterX = cardRect.left + cardRect.width / 2;
    const cardCenterY = cardRect.top + cardRect.height / 2;

    const dx = mousePos.x - cardCenterX;
    const dy = mousePos.y - cardCenterY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Smooth fisheye radius of influence
    const radius = 340;

    if (dist < radius) {
      const factor = Math.max(0, 1 - dist / radius);
      const calculatedScale = 1 + 0.38 * Math.pow(factor, 1.4);
      const calculatedZ = Math.round(50 - (dist / radius) * 35);
      setScale(calculatedScale);
      setZIndex(Math.max(calculatedZ, 20));
    } else {
      setScale(1);
      setZIndex(10);
    }
  }, [mousePos, containerRect]);

  const isPortrait = cert.aspectRatio === 'portrait';

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsDirectHover(true)}
      onMouseLeave={() => setIsDirectHover(false)}
      onClick={() => onSelect(cert)}
      style={{
        transform: `scale(${scale}) translateZ(0)`,
        zIndex: isDirectHover ? 60 : zIndex,
        transition: 'transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.18s ease'
      }}
      className={`group relative shrink-0 cursor-pointer rounded-2xl p-2 backdrop-blur-xl transition-all duration-200 select-none ${
        isDirectHover || scale > 1.15
          ? 'ring-2 ring-indigo-500/80 shadow-[0_25px_50px_-12px_rgba(99,102,241,0.35),0_0_24px_rgba(255,255,255,0.9)] bg-white/95'
          : 'ring-1 ring-white/70 shadow-[0_10px_30px_rgba(0,0,0,0.06)] bg-white/75 hover:bg-white/95'
      }`}
    >
      <div 
        className={`relative overflow-hidden rounded-xl bg-slate-900/5 ${
          isPortrait ? 'w-56 h-76 md:w-60 md:h-82' : 'w-80 h-56 md:w-88 md:h-60'
        }`}
      >
        <picture>
          <source srcSet={cert.image} type="image/webp" />
          <img
            src={cert.imagePng}
            alt={cert.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </picture>

        <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/20 pointer-events-none opacity-60 group-hover:opacity-40 transition-opacity" />

        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none gap-2">
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold backdrop-blur-md shadow-xs border ${cert.badgeColor}`}>
            {cert.badgeLabel}
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold backdrop-blur-md bg-slate-900/75 text-white/90 border border-white/20">
            {cert.tierLabel}
          </span>
        </div>

        <div 
          className={`absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-950/95 via-slate-900/70 to-transparent text-white transition-opacity duration-200 ${
            scale > 1.15 || isDirectHover ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="text-xs font-bold text-amber-300 truncate">
            {cert.level}
          </div>
          <div className="text-[11px] font-medium text-white/90 truncate mt-0.5">
            {cert.title}
          </div>
          <div className="flex items-center justify-between text-[10px] text-white/70 mt-1.5 pt-1.5 border-t border-white/10">
            <span>{cert.date}</span>
            <span className="flex items-center gap-1 text-indigo-300 font-bold">
              <Eye className="w-3 h-3" /> 点击检视大图
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function HonorWall() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [lightboxMode, setLightboxMode] = useState<'single' | 'paired'>('single');
  // Default view is gallery grid (画廊全览)
  const [viewMode, setViewMode] = useState<'grid' | 'flow' | 'pairs'>('grid');
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('all');
  const [isCopied, setIsCopied] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Mouse coordinate tracking for marquee flow mode
  const wallContainerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const [containerRect, setContainerRect] = useState<DOMRect | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (wallContainerRef.current) {
      setContainerRect(wallContainerRef.current.getBoundingClientRect());
      setMousePos({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseLeave = () => {
    setMousePos(null);
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedCert) return;

      if (e.key === 'Escape') {
        setSelectedCert(null);
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = CERTIFICATES.findIndex(c => c.id === selectedCert.id);
        if (currentIndex > 0) {
          setSelectedCert(CERTIFICATES[currentIndex - 1]);
          setZoomLevel(1);
        }
      } else if (e.key === 'ArrowRight') {
        const currentIndex = CERTIFICATES.findIndex(c => c.id === selectedCert.id);
        if (currentIndex < CERTIFICATES.length - 1) {
          setSelectedCert(CERTIFICATES[currentIndex + 1]);
          setZoomLevel(1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  // Open modal and reset zoom
  const openModal = (cert: CertificateItem) => {
    setSelectedCert(cert);
    setLightboxMode('single');
    setZoomLevel(1);
  };

  // Copy certificate verification number
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Filtered certificates list
  const filteredCertificates = CERTIFICATES.filter(cert => {
    if (activeCategory === 'all') return true;
    return cert.category === activeCategory;
  });

  // Companion certificate for paired inspection
  const companionCert = selectedCert?.relatedPage
    ? CERTIFICATES.find(c => c.page === selectedCert.relatedPage) || null
    : null;

  // Double certificates array for infinite marquee flow
  const repeatArray = (arr: CertificateItem[], count = 6) => {
    let result: CertificateItem[] = [];
    for (let i = 0; i < count; i++) {
      result = result.concat(arr);
    }
    return result;
  };

  // Row items for 3-row slower marquee
  const row1Items = repeatArray(ODD_CERTIFICATES, 6);
  const row2Items = repeatArray(EVEN_CERTIFICATES, 6);
  const row3Items = repeatArray([...CERTIFICATES], 4);

  return (
    <section 
      id="honor-wall" 
      className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-50/70 via-indigo-50/20 to-white"
    >
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-tr from-indigo-200/20 via-rose-200/15 to-amber-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-xl border border-white/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] text-indigo-700 text-xs font-bold mb-3">
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>官方权威证书 · 真实原件档案</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              个人荣誉墙 <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-rose-500 to-amber-500 font-extrabold text-2xl md:text-3xl ml-2">Honor Gallery</span>
            </h2>
            <p className="text-slate-600 text-sm md:text-base mt-2 max-w-2xl leading-relaxed">
              集中呈现在校期间斩获的国家级、省级与校级重点竞赛获奖证书、官方精装封套及优秀毕业生荣誉。
              <span className="font-semibold text-indigo-700 ml-1">
                点击任意证书卡片即可进入超高清原件检阅与赛事颁证详情核验。
              </span>
            </p>
          </div>

          {/* Action Bar & View Switcher */}
          <div className="flex flex-wrap items-center gap-2 bg-white/70 backdrop-blur-2xl p-1.5 rounded-2xl border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-indigo-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="网格画廊布局"
              >
                <Grid className="w-3.5 h-3.5" />
                <span>画廊全览</span>
              </button>

              <button
                onClick={() => setViewMode('flow')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === 'flow'
                    ? 'bg-white text-indigo-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="3行循环慢速流动展廊"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>3行慢速流动</span>
              </button>

              <button
                onClick={() => setViewMode('pairs')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === 'pairs'
                    ? 'bg-white text-indigo-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="精装封面与获奖内页联动"
              >
                <Columns className="w-3.5 h-3.5" />
                <span>封面内页配对</span>
              </button>
            </div>

            <a
              href="/assets/aistudio/__-______-___6bcdb434.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 hover:text-indigo-600 hover:bg-indigo-50/80 transition-colors"
              title="在线阅读或下载官方原始PDF文件"
            >
              <FileText className="w-3.5 h-3.5 text-indigo-500" />
              <span>原始PDF</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          </div>
        </div>

        {/* Top 4 Key Achievements Ribbons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mb-8">
          <div className="bg-white/60 backdrop-blur-xl border border-white/90 rounded-2xl p-4 shadow-[0_2px_16px_rgba(0,0,0,0.02)] flex items-center gap-3.5 transition-transform hover:-translate-y-0.5">
            <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-600 flex items-center justify-center font-black shadow-xs shrink-0">
              <Trophy className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <div className="text-[11px] text-slate-500 font-semibold">全国A类赛事 · 最高奖</div>
              <div className="text-sm md:text-base font-extrabold text-slate-800 leading-tight">三创赛校赛特等奖</div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-xl border border-white/90 rounded-2xl p-4 shadow-[0_2px_16px_rgba(0,0,0,0.02)] flex items-center gap-3.5 transition-transform hover:-translate-y-0.5">
            <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-200/80 text-indigo-600 flex items-center justify-center font-black shadow-xs shrink-0">
              <AwardIcon className="w-5 h-5 text-indigo-500" />
            </div>
            <div>
              <div className="text-[11px] text-slate-500 font-semibold">省级权威赛事 · 铜奖</div>
              <div className="text-sm md:text-base font-extrabold text-slate-800 leading-tight">挑战杯省三等奖</div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-xl border border-white/90 rounded-2xl p-4 shadow-[0_2px_16px_rgba(0,0,0,0.02)] flex items-center gap-3.5 transition-transform hover:-translate-y-0.5">
            <div className="w-11 h-11 rounded-xl bg-cyan-50 border border-cyan-200/80 text-cyan-600 flex items-center justify-center font-black shadow-xs shrink-0">
              <Sparkles className="w-5 h-5 text-cyan-500" />
            </div>
            <div>
              <div className="text-[11px] text-slate-500 font-semibold">全国A类赛事 · 区域赛</div>
              <div className="text-sm md:text-base font-extrabold text-slate-800 leading-tight">服务外包大赛三等奖</div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-xl border border-white/90 rounded-2xl p-4 shadow-[0_2px_16px_rgba(0,0,0,0.02)] flex items-center gap-3.5 transition-transform hover:-translate-y-0.5">
            <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-200/80 text-rose-600 flex items-center justify-center font-black shadow-xs shrink-0">
              <BookOpen className="w-5 h-5 text-rose-500" />
            </div>
            <div>
              <div className="text-[11px] text-slate-500 font-semibold">综合素质评定 · 最高荣誉</div>
              <div className="text-sm md:text-base font-extrabold text-slate-800 leading-tight">2025届 优秀毕业生</div>
            </div>
          </div>
        </div>

        {/* MODE 1: Gallery Grid (画廊全览 - Default) */}
        {viewMode === 'grid' && (
          <div>
            {/* Category Filter Chips */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <span className="text-xs font-bold text-slate-500 mr-1">分类检视:</span>
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeCategory === 'all'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200/80'
                }`}
              >
                全部档案 ({CERTIFICATES.length})
              </button>
              <button
                onClick={() => setActiveCategory('competition')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeCategory === 'competition'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200/80'
                }`}
              >
                权威竞赛获奖 ({CERTIFICATES.filter(c => c.category === 'competition').length})
              </button>
              <button
                onClick={() => setActiveCategory('cover')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeCategory === 'cover'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200/80'
                }`}
              >
                官方精装封套 ({CERTIFICATES.filter(c => c.category === 'cover').length})
              </button>
              <button
                onClick={() => setActiveCategory('comprehensive')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeCategory === 'comprehensive'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200/80'
                }`}
              >
                综合评优荣誉 ({CERTIFICATES.filter(c => c.category === 'comprehensive').length})
              </button>
            </div>

            {/* Gallery Cards Grid: 5 columns on desktop matching user's layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
              {filteredCertificates.map((cert) => (
                <motion.div
                  key={`grid-${cert.id}`}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  onClick={() => openModal(cert)}
                  className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-2xl p-3 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_-10px_rgba(30,27,75,0.12)] cursor-pointer group flex flex-col justify-between overflow-hidden relative"
                >
                  {/* Subtle top edge glow */}
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Museum matting mount container: cleanly houses both portrait and landscape certificates */}
                  <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-slate-100/80 to-slate-200/40 p-2 flex items-center justify-center aspect-[1.38/1] mb-3 group-hover:bg-slate-100/90 transition-colors">
                    {/* Certificate Image */}
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Light sweep shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />

                    {/* Top Badges */}
                    <div className="absolute top-2 left-2 right-2 flex items-center justify-between pointer-events-none">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold backdrop-blur-md shadow-xs border ${cert.badgeColor}`}>
                        {cert.badgeLabel}
                      </span>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full bg-white/90 text-indigo-600 shadow-xs">
                        <Maximize2 className="w-3 h-3" />
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-indigo-600 truncate mb-1">
                        {cert.level}
                      </div>
                      <div className="text-xs md:text-sm font-extrabold text-slate-800 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
                        {cert.title}
                      </div>
                      <div className="text-[10px] text-slate-500 line-clamp-1 mt-1 font-medium">
                        {cert.issuer}
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-400 mt-3 pt-2 border-t border-slate-100 flex items-center justify-between font-medium">
                      <span>{cert.date}</span>
                      <span className="text-indigo-600 font-bold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                        检视 ➔
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* MODE 2: 3-Row Flowing Marquee (速度已大幅降低，证书放大，鼠标悬停平滑展开) */}
        {viewMode === 'flow' && (
          <div 
            ref={wallContainerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full space-y-6 py-6 select-none overflow-hidden"
          >
            {/* Left & Right Gradient Shadows */}
            <div className="absolute inset-y-0 left-0 w-24 md:w-44 bg-gradient-to-r from-slate-50/95 to-transparent z-20 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 md:w-44 bg-gradient-to-l from-slate-50/95 to-transparent z-20 pointer-events-none" />

            {/* Row 1: 奇数序列证书 (Speed 85s, LTR) */}
            <div className="marquee-row relative flex overflow-visible">
              <div 
                className="animate-marquee-ltr flex items-center gap-5 px-3"
                style={{ animationDuration: '85s' }}
              >
                {row1Items.map((cert, idx) => (
                  <MarqueeCard
                    key={`flow-r1-${cert.id}-${idx}`}
                    cert={cert}
                    mousePos={mousePos}
                    containerRect={containerRect}
                    onSelect={openModal}
                  />
                ))}
              </div>
            </div>

            {/* Row 2: 偶数序列证书 (Speed 110s, 更加舒缓, LTR) */}
            <div className="marquee-row relative flex overflow-visible">
              <div 
                className="animate-marquee-ltr flex items-center gap-5 px-3"
                style={{ animationDuration: '110s' }}
              >
                {row2Items.map((cert, idx) => (
                  <MarqueeCard
                    key={`flow-r2-${cert.id}-${idx}`}
                    cert={cert}
                    mousePos={mousePos}
                    containerRect={containerRect}
                    onSelect={openModal}
                  />
                ))}
              </div>
            </div>

            {/* Row 3: 全集交替循环 (Speed 95s, LTR) */}
            <div className="marquee-row relative flex overflow-visible">
              <div 
                className="animate-marquee-ltr flex items-center gap-5 px-3"
                style={{ animationDuration: '95s' }}
              >
                {row3Items.map((cert, idx) => (
                  <MarqueeCard
                    key={`flow-r3-${cert.id}-${idx}`}
                    cert={cert}
                    mousePos={mousePos}
                    containerRect={containerRect}
                    onSelect={openModal}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MODE 3: Paired Booklet View (封套与获奖证书内页联动并览) */}
        {viewMode === 'pairs' && (
          <div className="space-y-6">
            <div className="text-xs font-bold text-slate-500 mb-2">
              官方精装硬壳封面与获奖证书内页对应联动：
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CERTIFICATE_PAIRS.map((pair) => (
                <div 
                  key={`pair-${pair.pairId}`}
                  className="bg-white/85 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex flex-col justify-between"
                >
                  <div className="text-xs font-black text-slate-800 mb-3 line-clamp-1">
                    {pair.title}
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    {pair.coverItem && (
                      <div 
                        onClick={() => openModal(pair.coverItem!)}
                        className="group cursor-pointer rounded-xl bg-slate-100/80 p-2 flex flex-col items-center border border-slate-200/60 hover:bg-slate-100 transition-colors"
                      >
                        <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full mb-1.5 border border-blue-200/60">
                          {pair.coverItem.badgeLabel}
                        </span>
                        <div className="aspect-[1.35/1] w-full flex items-center justify-center overflow-hidden rounded-lg">
                          <img 
                            src={pair.coverItem.image} 
                            alt={pair.coverItem.title} 
                            className="max-h-full object-contain transition-transform group-hover:scale-105"
                          />
                        </div>
                        <span className="text-[10px] font-bold text-slate-700 text-center truncate w-full mt-1.5">
                          {pair.coverItem.level}
                        </span>
                      </div>
                    )}

                    <div 
                      onClick={() => openModal(pair.awardItem)}
                      className="group cursor-pointer rounded-xl bg-slate-100/80 p-2 flex flex-col items-center border border-slate-200/60 hover:bg-slate-100 transition-colors"
                    >
                      <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full mb-1.5 border border-indigo-200/60">
                        {pair.awardItem.badgeLabel}
                      </span>
                      <div className="aspect-[1.35/1] w-full flex items-center justify-center overflow-hidden rounded-lg">
                        <img 
                          src={pair.awardItem.image} 
                          alt={pair.awardItem.title} 
                          className="max-h-full object-contain transition-transform group-hover:scale-105"
                        />
                      </div>
                      <span className="text-[10px] font-bold text-slate-700 text-center truncate w-full mt-1.5">
                        {pair.awardItem.level}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                    <span>{pair.awardItem.issuer}</span>
                    <button
                      onClick={() => openModal(pair.awardItem)}
                      className="font-bold text-indigo-600 hover:text-indigo-800"
                    >
                      详细查看 ➔
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* LIGHTBOX MODAL: Professional High-Res Inspection */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-slate-950/85 backdrop-blur-2xl overflow-y-auto"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-white/60 overflow-hidden flex flex-col max-h-[92vh]"
            >
              {/* Modal Top Bar */}
              <div className="p-4 md:px-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                <div className="flex items-center gap-2.5">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${selectedCert.badgeColor}`}>
                    {selectedCert.badgeLabel}
                  </span>
                  <span className="text-xs font-bold text-slate-600 bg-white px-2.5 py-0.5 rounded-full border border-slate-200 shadow-2xs">
                    {selectedCert.tierLabel}
                  </span>
                </div>

                {/* Right controls: Zoom & Companion Switcher */}
                <div className="flex items-center gap-2">
                  {/* Companion Switcher */}
                  {companionCert && (
                    <button
                      onClick={() => {
                        setSelectedCert(companionCert);
                        setZoomLevel(1);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 transition-colors"
                      title={companionCert.kind === 'cover' ? '切换查看精装封套' : '切换查看获奖内页'}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>查看对应{companionCert.kind === 'cover' ? '精装封套' : '获奖证书'}</span>
                    </button>
                  )}

                  {/* Zoom Controls */}
                  <div className="hidden sm:flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-0.5 shadow-2xs">
                    <button
                      onClick={() => setZoomLevel(prev => Math.max(0.8, prev - 0.2))}
                      className="p-1 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
                      title="缩小"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[10px] font-mono font-bold text-slate-500 px-1">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    <button
                      onClick={() => setZoomLevel(prev => Math.min(2.0, prev + 0.2))}
                      className="p-1 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
                      title="放大"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                    {zoomLevel !== 1 && (
                      <button
                        onClick={() => setZoomLevel(1)}
                        className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                        title="复位"
                      >
                        <RotateCcw className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedCert(null)}
                    className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Content Body */}
              <div className="overflow-y-auto p-4 md:p-6 space-y-6">
                {/* Image Inspection Canvas */}
                <div className="relative flex items-center justify-center bg-slate-950/5 rounded-2xl p-4 md:p-6 min-h-[380px] overflow-hidden">
                  <div 
                    style={{ transform: `scale(${zoomLevel})` }}
                    className="relative max-h-[58vh] max-w-full flex items-center justify-center transition-transform duration-200 ease-out"
                  >
                    <img
                      src={selectedCert.image}
                      alt={selectedCert.title}
                      className="max-h-[56vh] max-w-full rounded-xl shadow-2xl object-contain ring-1 ring-slate-900/10 select-none"
                    />
                  </div>
                </div>

                {/* Professional Details Grid */}
                <div className="bg-slate-50/90 rounded-2xl p-5 border border-slate-200/80 space-y-4">
                  <div>
                    <div className="text-xs font-bold text-indigo-600 mb-1">
                      {selectedCert.level}
                    </div>
                    <h3 className="text-lg md:text-xl font-black text-slate-900 leading-snug">
                      {selectedCert.title}
                    </h3>
                    {selectedCert.subtitle && (
                      <p className="text-sm font-semibold text-slate-600 mt-1">
                        {selectedCert.subtitle}
                      </p>
                    )}
                    <p className="text-xs md:text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {selectedCert.description}
                    </p>
                  </div>

                  {/* Metadata Chips */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 pt-3 border-t border-slate-200/80 text-xs">
                    <div className="flex items-start gap-2">
                      <Building className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-slate-400 font-medium">颁发单位 / 组委会</span>
                        <p className="font-bold text-slate-800 mt-0.5 leading-tight">{selectedCert.issuer}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Calendar className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-slate-400 font-medium">颁发日期</span>
                        <p className="font-bold text-slate-800 mt-0.5">{selectedCert.date}</p>
                      </div>
                    </div>

                    {selectedCert.certNumber && (
                      <div className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-slate-400 font-medium">证书防伪编号</span>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200/80 text-[11px]">
                              {selectedCert.certNumber}
                            </span>
                            <button
                              onClick={() => handleCopyCode(selectedCert.certNumber!)}
                              className="text-slate-400 hover:text-indigo-600 p-0.5 transition-colors"
                              title="复制证书编号"
                            >
                              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {selectedCert.teamMembers && selectedCert.teamMembers.length > 0 && (
                      <div className="flex items-start gap-2">
                        <Users className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-slate-400 font-medium">参赛团队 / 成员</span>
                          <p className="font-bold text-slate-800 mt-0.5">{selectedCert.teamMembers.join('、')}</p>
                        </div>
                      </div>
                    )}

                    {selectedCert.advisors && selectedCert.advisors.length > 0 && (
                      <div className="flex items-start gap-2">
                        <UserCheck className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-slate-400 font-medium">指导教师</span>
                          <p className="font-bold text-slate-800 mt-0.5">{selectedCert.advisors.join('、')}</p>
                        </div>
                      </div>
                    )}

                    {selectedCert.recipient && (
                      <div className="flex items-start gap-2">
                        <Trophy className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-slate-400 font-medium">受表彰对象</span>
                          <p className="font-bold text-slate-800 mt-0.5">{selectedCert.recipient}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 md:px-6 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <a
                    href={selectedCert.image}
                    download={`荣誉证书_${selectedCert.title}.webp`}
                    className="px-3.5 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 shadow-2xs transition-colors"
                  >
                    下载高清原图
                  </a>
                  <a
                    href="/assets/aistudio/__-______-___6bcdb434.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl text-xs font-bold text-indigo-700 transition-colors flex items-center gap-1"
                  >
                    <span>查验官方PDF</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                </div>

                {/* Left/Right Certificate Pager */}
                <div className="flex items-center gap-1.5">
                  <button
                    disabled={selectedCert.page <= 1}
                    onClick={() => {
                      const prev = CERTIFICATES.find(c => c.page === selectedCert.page - 1);
                      if (prev) {
                        setSelectedCert(prev);
                        setZoomLevel(1);
                      }
                    }}
                    className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    title="上一项 (快捷键 ←)"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono font-bold text-slate-500 px-2">
                    {selectedCert.page} / {CERTIFICATES.length}
                  </span>
                  <button
                    disabled={selectedCert.page >= CERTIFICATES.length}
                    onClick={() => {
                      const next = CERTIFICATES.find(c => c.page === selectedCert.page + 1);
                      if (next) {
                        setSelectedCert(next);
                        setZoomLevel(1);
                      }
                    }}
                    className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    title="下一项 (快捷键 →)"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
