export type CertificateCategory = 'all' | 'competition' | 'cover' | 'comprehensive';

export interface CertificateItem {
  id: string;
  page: number; // 1-10 in original official PDF
  category: 'competition' | 'cover' | 'comprehensive';
  kind: 'certificate' | 'cover';
  title: string;
  subtitle?: string;
  level: string; // Official award level
  tier: 'national' | 'provincial' | 'university'; // 赛事层级
  tierLabel: string;
  badgeLabel: string; // Display badge on card
  badgeColor: string; // UI pill styling
  issuer: string;
  organizer?: string;
  date: string;
  certNumber?: string;
  image: string; // webp path
  imagePng: string; // png fallback path
  aspectRatio: 'landscape' | 'portrait';
  pairId: number; // Pairing for related cover/certificate
  relatedRole: 'certificate' | 'cover' | 'primary' | 'secondary';
  relatedPage?: number;
  relatedTitle?: string;
  tags: string[];
  teamMembers?: string[];
  advisors?: string[];
  recipient?: string;
  description: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-p1',
    page: 1,
    category: 'competition',
    kind: 'certificate',
    title: '第十六届全国大学生电子商务“创新、创意及创业”挑战赛',
    subtitle: '中南财经政法大学校级赛 特等奖',
    level: '校级赛 特等奖',
    tier: 'national',
    tierLabel: '全国A类赛事',
    badgeLabel: '特等奖',
    badgeColor: 'bg-amber-500/90 text-white border-amber-300/60 shadow-amber-500/20',
    issuer: '全国大学生电子商务“三创赛”竞赛组织委员会',
    date: '2026年5月15日',
    certNumber: 'XS2026170160610010516026051',
    image: '/assets/certificates/optimized/cert_01.webp',
    imagePng: '/assets/certificates/optimized/cert_01.png',
    aspectRatio: 'portrait',
    pairId: 1,
    relatedRole: 'primary',
    relatedPage: 2,
    relatedTitle: '中国国际大学生创新大赛 校级二等奖',
    tags: ['国家A类赛事', '全校特等奖', '电子商务', '创新创业'],
    teamMembers: ['参赛团队', '邱鹏（主要成员）'],
    advisors: ['史战文 (中南财经政法大学)', '王志 (湖北问茶农业科技)', '饶澜靖 (武汉益星创科技)'],
    description: '在第十六届全国大学生电子商务“三创赛”中南财经政法大学选拔赛中，团队方案在全校数百个项目中综合排名前列，荣获最高荣誉“特等奖”。'
  },
  {
    id: 'cert-p2',
    page: 2,
    category: 'competition',
    kind: 'certificate',
    title: '中国国际大学生创新大赛 (2026)',
    subtitle: '中南财经政法大学选拔赛决赛 二等奖',
    level: '校级决赛 二等奖',
    tier: 'national',
    tierLabel: '全国顶尖双创',
    badgeLabel: '二等奖',
    badgeColor: 'bg-orange-500/90 text-white border-orange-300/60 shadow-orange-500/20',
    issuer: '共青团中南财经政法大学委员会 / 中南财经政法大学创业学院',
    date: '2026年7月',
    image: '/assets/certificates/optimized/cert_02.webp',
    imagePng: '/assets/certificates/optimized/cert_02.png',
    aspectRatio: 'landscape',
    pairId: 1,
    relatedRole: 'secondary',
    relatedPage: 1,
    relatedTitle: '全国大学生“三创赛”校赛 特等奖',
    tags: ['国家级赛事校选', '双创决赛', '二等奖', '商业模式'],
    teamMembers: ['刘同学', '邱鹏 等'],
    advisors: ['郑家喜', '史战文', '喻良涛'],
    description: '在中国国际大学生创新大赛（2026）校级选拔赛中进入全校总决赛，获评评委高度认可并摘得二等奖。'
  },
  {
    id: 'cert-p3',
    page: 3,
    category: 'cover',
    kind: 'cover',
    title: '中国大学生服务外包创新创业大赛 中部区域赛',
    subtitle: '国家级A类赛事区域赛 官方精装封套',
    level: '官方精装封套',
    tier: 'national',
    tierLabel: '国家A类赛事',
    badgeLabel: '精装封套',
    badgeColor: 'bg-blue-600/90 text-white border-blue-300/60 shadow-blue-600/20',
    issuer: '中国大学生服务外包创新创业大赛中部区域赛组委会',
    date: '2026年度',
    image: '/assets/certificates/optimized/cert_03.webp',
    imagePng: '/assets/certificates/optimized/cert_03.png',
    aspectRatio: 'landscape',
    pairId: 2,
    relatedRole: 'cover',
    relatedPage: 4,
    relatedTitle: '中国大学生服务外包创新创业大赛 创业实践类 三等奖',
    tags: ['服务外包大赛', '中部区域赛', '官方封套', '高规格认证'],
    description: '中国大学生服务外包创新创业大赛中部区域赛组委会统一配发的精装深蓝荣誉证书硬壳外封。'
  },
  {
    id: 'cert-p4',
    page: 4,
    category: 'competition',
    kind: 'certificate',
    title: '第十七届中国大学生服务外包创新创业大赛 中部区域赛',
    subtitle: '创业实践类 区域三等奖',
    level: '区域赛 三等奖',
    tier: 'national',
    tierLabel: '国家A类赛事',
    badgeLabel: '区域三等奖',
    badgeColor: 'bg-cyan-600/90 text-white border-cyan-300/60 shadow-cyan-600/20',
    issuer: '中国大学生服务外包创新创业大赛中部区域赛组委会',
    date: '2026年6月',
    certNumber: 'MT2608412B3019',
    image: '/assets/certificates/optimized/cert_04.webp',
    imagePng: '/assets/certificates/optimized/cert_04.png',
    aspectRatio: 'landscape',
    pairId: 2,
    relatedRole: 'certificate',
    relatedPage: 3,
    relatedTitle: '服务外包创新创业大赛 官方精装封套',
    tags: ['国家A类赛事', '服务外包', '创业实践类', '中部区域赛'],
    teamMembers: ['中南财经政法大学团队', '邱鹏 等'],
    advisors: ['郑家喜', '喻良涛'],
    description: '在第十七届中国大学生服务外包创新创业大赛中部区域赛中，团队申报的创业实践类项目成功晋级并斩获区域三等奖。'
  },
  {
    id: 'cert-p5',
    page: 5,
    category: 'cover',
    kind: 'cover',
    title: '2026 湖北省第十四届“挑战杯”大学生创业计划竞赛',
    subtitle: '“创新湖北·青力青为” 省级官方蓝韵封套',
    level: '省级蓝韵精装封面',
    tier: 'provincial',
    tierLabel: '省级顶级竞赛',
    badgeLabel: '省级封套',
    badgeColor: 'bg-indigo-600/90 text-white border-indigo-300/60 shadow-indigo-600/20',
    issuer: '湖北省“挑战杯”大学生创业计划竞赛组织委员会',
    date: '2026年6月',
    image: '/assets/certificates/optimized/cert_05.webp',
    imagePng: '/assets/certificates/optimized/cert_05.png',
    aspectRatio: 'landscape',
    pairId: 3,
    relatedRole: 'cover',
    relatedPage: 6,
    relatedTitle: '湖北省第十四届“挑战杯”大学生创业计划竞赛 三等奖',
    tags: ['挑战杯', '省级顶尖赛事', '团省委官方', '蓝韵装帧'],
    description: '2026年湖北省第十四届“挑战杯”大学生创业计划竞赛精装外封，烫印“创新湖北·青力青为”与黄鹤楼荆楚地标。'
  },
  {
    id: 'cert-p6',
    page: 6,
    category: 'competition',
    kind: 'certificate',
    title: '湖北省第十四届“挑战杯”大学生创业计划竞赛',
    subtitle: '省级竞赛 铜奖 / 三等奖',
    level: '省级 三等奖 (铜奖)',
    tier: 'provincial',
    tierLabel: '省级权威大奖',
    badgeLabel: '省级三等奖',
    badgeColor: 'bg-indigo-700/90 text-white border-indigo-300/60 shadow-indigo-700/20',
    issuer: '共青团湖北省委 / 湖北省教育厅 / 湖北省人力资源和社会保障厅 / 湖北省科协 / 湖北省学联',
    organizer: '中国地质大学 (武汉)',
    date: '2026年6月',
    image: '/assets/certificates/optimized/cert_06.webp',
    imagePng: '/assets/certificates/optimized/cert_06.png',
    aspectRatio: 'landscape',
    pairId: 3,
    relatedRole: 'certificate',
    relatedPage: 5,
    relatedTitle: '湖北省“挑战杯” 官方蓝韵精装封面',
    tags: ['挑战杯', '省级三大奖', '五部门联章', '核心战绩'],
    teamMembers: ['中南财经政法大学团队', '邱鹏 等'],
    advisors: ['郑家喜', '史战文'],
    description: '由共青团湖北省委、省教育厅、省人社厅、省科协、省学联五大权威厅局联合盖印颁发的“挑战杯”省级权威三等奖证书。'
  },
  {
    id: 'cert-p7',
    page: 7,
    category: 'cover',
    kind: 'cover',
    title: '中南财经政法大学 证书封套',
    subtitle: '“博文明理 厚德济世” 校训烫金大红封',
    level: '大学官方烫金封套',
    tier: 'university',
    tierLabel: '中南财经政法大学',
    badgeLabel: '烫金红封',
    badgeColor: 'bg-rose-600/90 text-white border-rose-300/60 shadow-rose-600/20',
    issuer: '中南财经政法大学 (ZHONGNAN UNIVERSITY OF ECONOMICS AND LAW)',
    date: '2026年',
    image: '/assets/certificates/optimized/cert_07.webp',
    imagePng: '/assets/certificates/optimized/cert_07.png',
    aspectRatio: 'landscape',
    pairId: 4,
    relatedRole: 'cover',
    relatedPage: 8,
    relatedTitle: '中南财经政法大学第十二届“明理杯” 二等奖',
    tags: ['中南大', '烫金红封', '校训印记', '精装证书'],
    description: '中南财经政法大学官方精装双折大红证书封套，烫印校徽及校训“博文明理，厚德济世”。'
  },
  {
    id: 'cert-p8',
    page: 8,
    category: 'competition',
    kind: 'certificate',
    title: '中南财经政法大学第十二届“明理杯”大学生创新创业竞赛',
    subtitle: '校赛 决赛二等奖',
    level: '校赛 二等奖',
    tier: 'university',
    tierLabel: '中南财经政法大学',
    badgeLabel: '校赛二等奖',
    badgeColor: 'bg-red-500/90 text-white border-red-300/60 shadow-red-500/20',
    issuer: '共青团中南财经政法大学委员会 / 中南财经政法大学创业学院',
    date: '2026年5月',
    image: '/assets/certificates/optimized/cert_08.webp',
    imagePng: '/assets/certificates/optimized/cert_08.png',
    aspectRatio: 'landscape',
    pairId: 4,
    relatedRole: 'certificate',
    relatedPage: 7,
    relatedTitle: '中南财经政法大学 烫金红封',
    tags: ['明理杯', '校级二等奖', '创新创业', '中南大'],
    teamMembers: ['负责人及成员', '邱鹏 等'],
    description: '在中南财经政法大学第十二届“明理杯”大学生创新创业竞赛校赛中表现优异，经多轮评审荣获校级二等奖。'
  },
  {
    id: 'cert-p9',
    page: 9,
    category: 'cover',
    kind: 'cover',
    title: '湖北第二师范学院 荣誉证书封套',
    subtitle: '“学高身正 诚毅笃行” 经典绸面大红封套',
    level: '母校综合表彰封套',
    tier: 'university',
    tierLabel: '湖北第二师范学院',
    badgeLabel: '绸面红封',
    badgeColor: 'bg-red-700/90 text-white border-red-300/60 shadow-red-700/20',
    issuer: '湖北第二师范学院 (HUBEI UNIVERSITY OF EDUCATION)',
    date: '2025年',
    image: '/assets/certificates/optimized/cert_09.webp',
    imagePng: '/assets/certificates/optimized/cert_09.png',
    aspectRatio: 'landscape',
    pairId: 5,
    relatedRole: 'cover',
    relatedPage: 10,
    relatedTitle: '湖北第二师范学院 2025届“优秀毕业生”荣誉称号',
    tags: ['优秀毕业生', '红装封面', '母校荣誉', '典雅封套'],
    description: '湖北第二师范学院荣誉证书红绸装帧封套，印有校徽校训“学高身正，诚毅笃行”。'
  },
  {
    id: 'cert-p10',
    page: 10,
    category: 'comprehensive',
    kind: 'certificate',
    title: '湖北第二师范学院 2025届“优秀毕业生”荣誉称号',
    subtitle: '大学四年综合评选最高个人荣誉',
    level: '2025届 优秀毕业生',
    tier: 'university',
    tierLabel: '毕业生最高评优',
    badgeLabel: '优秀毕业生',
    badgeColor: 'bg-emerald-600/90 text-white border-emerald-300/60 shadow-emerald-600/20',
    issuer: '湖北第二师范学院',
    date: '2025年6月',
    certNumber: 'ESXJYB20250203',
    image: '/assets/certificates/optimized/cert_10.webp',
    imagePng: '/assets/certificates/optimized/cert_10.png',
    aspectRatio: 'landscape',
    pairId: 5,
    relatedRole: 'certificate',
    relatedPage: 9,
    relatedTitle: '湖北第二师范学院 荣誉证书封套',
    tags: ['优秀毕业生', '大学最高评优', '学业与实践综合', '官方表彰'],
    recipient: '邱鹏 同学',
    description: '在校期间思想品德优秀，学业刻苦，实践能力突出，经学院严格遴选与全校公示，荣获2025届“优秀毕业生”崇高荣誉称号。'
  }
];

// Related companion groups (Cover + Award Certificate)
export interface CertificatePair {
  pairId: number;
  title: string;
  coverItem?: CertificateItem;
  awardItem: CertificateItem;
}

export const CERTIFICATE_PAIRS: CertificatePair[] = [
  {
    pairId: 1,
    title: '全国三创赛校赛特等奖 ＆ 中国国际双创大赛校级二等奖',
    coverItem: CERTIFICATES[0], // Page 1
    awardItem: CERTIFICATES[1]  // Page 2
  },
  {
    pairId: 2,
    title: '中国大学生服务外包创新创业大赛 中部区域赛：官方封套 ＆ 区域三等奖',
    coverItem: CERTIFICATES[2], // Page 3
    awardItem: CERTIFICATES[3]  // Page 4
  },
  {
    pairId: 3,
    title: '2026 湖北省第十四届“挑战杯”大学生创业计划竞赛：蓝韵封面 ＆ 省级三等奖',
    coverItem: CERTIFICATES[4], // Page 5
    awardItem: CERTIFICATES[5]  // Page 6
  },
  {
    pairId: 4,
    title: '中南财经政法大学第十二届“明理杯”：烫金红封 ＆ 校赛二等奖',
    coverItem: CERTIFICATES[6], // Page 7
    awardItem: CERTIFICATES[7]  // Page 8
  },
  {
    pairId: 5,
    title: '湖北第二师范学院：典雅红封 ＆ 2025届“优秀毕业生”官方表彰',
    coverItem: CERTIFICATES[8], // Page 9
    awardItem: CERTIFICATES[9]  // Page 10
  }
];

export const ODD_CERTIFICATES = CERTIFICATES.filter((_, idx) => idx % 2 === 0);
export const EVEN_CERTIFICATES = CERTIFICATES.filter((_, idx) => idx % 2 === 1);

