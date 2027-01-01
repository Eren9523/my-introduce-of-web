// This list is the public portfolio. Keep internal URLs, repositories and admin pages out.
// The first six appear on the home page. Filters and counts are derived from the list.
export const categories = ['数据产品', 'AI 应用', '效率工具', '游戏与交互', '网站设计'] as const;
export type Category = (typeof categories)[number];

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: Category;
  tags: string[];
  image?: string;
  access?: string;
} & ({ link: string; github?: string } | { link?: never; github: string });

export const PROJECTS: Project[] = [
  {
    id: 'windops', title: '风鉴 WindOps', subtitle: '风电运维模拟平台',
    category: '数据产品', tags: ['风电运维', '数据可视化', '3D'],
    description: '从风场地图定位低效机组，回放历史风况，比较不同检修方案对发电量的影响。',
    link: 'https://windops.eren9523.fun/', github: 'https://github.com/Eren9523/windops',
    image: 'windops',
  },
  {
    id: 'island-of-cats', title: '猫之岛', subtitle: 'Island of Cats',
    category: '游戏与交互', tags: ['3D', '海岛探索', '猫知道'],
    description: '跟着一只戴草帽的小猫登上海岛，在浏览器里探索海岸、码头和岛上的日常。',
    link: 'https://islandofcat.eren9523.fun/', image: 'island',
  },
  {
    id: 'miaomiao', title: '喵喵庙', subtitle: '四六级英语写作',
    category: 'AI 应用', tags: ['英语学习', 'AI 写作', 'MiaomiaoCat'],
    description: '先用中文列出观点和例子，再把它们整理成英语作文。常用表达可以单独收进句库。',
    link: 'https://miaomiao.eren9523.fun/', github: 'https://github.com/Eren9523/miaomiaocat',
    image: 'miaomiao',
  },
  {
    id: 'erenlink', title: 'ErenLink', subtitle: '跨设备文件传输',
    category: '效率工具', tags: ['跨端', '文件传输', '设备配对'],
    description: '把电脑和手机配对，在自己的设备间传送文件、文字和语音消息。',
    link: 'https://erenlink.eren9523.fun/', access: '需配对',
  },
  {
    id: 'talentbridge', title: '接棒 TalentBridge', subtitle: '校园团队交接',
    category: '数据产品', tags: ['团队协作', '人才管理', '项目交接'],
    description: '从成员做过的项目梳理团队能力，找出毕业后容易断档的工作，提前安排带教和交接。',
    link: 'https://hr.eren9523.fun/', image: 'talent',
  },
  {
    id: 'four-scenes', title: '四幕', subtitle: 'Four Scenes',
    category: '游戏与交互', tags: ['实时渲染', '3D', '互动叙事'],
    description: '漫步樱花小镇，转动镜头看雨夜街角，或拖动时间轴，让展台和跑车逐件组装。',
    link: 'https://four-scenes.eren9523.fun/', image: 'scenes',
  },
  {
    id: 'penguinquant', title: 'PenguinQuant', subtitle: '量化投研分析',
    category: '数据产品', tags: ['量化金融', '策略回测', 'AI 投研'],
    description: '从行情数据出发，研究交易策略，在历史数据上回测并查看表现。',
    link: 'https://penguinquant.eren9523.fun/', github: 'https://github.com/Eren9523/PenguinQuant',
    image: 'quant',
  },
  {
    id: 'night-tide', title: '夜潮行动', subtitle: 'Night Tide',
    category: '游戏与交互', tags: ['战术游戏', '单人', '键鼠'],
    description: '用键盘和鼠标指挥小队，在雨夜港区执行单人战术任务，也可以进入训练营练习。',
    link: 'https://night-tide.eren9523.fun/', access: '电脑体验', image: 'night',
  },
  {
    id: 'topic-hotlist', title: '热点选题助手', subtitle: 'Topic Hotlist Skill',
    category: 'AI 应用', tags: ['Skill', '内容运营', '热点分析'],
    description: '按游戏、AI 社交和校招等方向筛选热榜，把零散的热点整理成有优先级的选题清单。',
    github: 'https://github.com/Eren9523/topic-hotlist-skill',
  },
  {
    id: 'cert', title: '证书中心', subtitle: '培训证书排版',
    category: '效率工具', tags: ['版式设计', '证书预览', '导出'],
    description: '编辑培训与实训证书的文字，预览排版并导出样稿。演示页面仅用于试排。',
    link: 'https://cert.eren9523.fun/',
  },
  {
    id: 'finance-assistant', title: '金融大模型推荐助手', subtitle: '银行模型市场',
    category: 'AI 应用', tags: ['金融科技', '模型推荐', '业务匹配'],
    description: '用自然语言描述银行业务需求，在模型市场中查找和比较适合这项任务的模型。',
    link: 'https://finance.eren9523.fun/', github: 'https://github.com/Eren9523/finance-project',
  },
  {
    id: 'agriculture', title: '智慧农业网站', subtitle: '灌溉产品与工程案例',
    category: '网站设计', tags: ['企业网站', '农业科技', '智灌先锋'],
    description: '围绕灌溉场景组织产品、行业方案和工程案例，让访客从实际需求找到适用设备。',
    link: 'https://hnzhiguan.cn/', github: 'https://github.com/Eren9523/Web-poject', access: '浏览网站',
  },
  {
    id: 'web-agent', title: 'Web Agent', subtitle: '在线 AI 助手',
    category: 'AI 应用', tags: ['大模型', '智能问答', '对话'],
    description: '在站内开启多轮对话，用来整理思路、修改文案或讨论代码。',
    link: '/chat',
  },
  {
    id: 'ecom-calc', title: 'E-Metric', subtitle: '电商运营计算器',
    category: '数据产品', tags: ['电商运营', 'ROI', '成本测算'],
    description: '输入流量、转化与投放成本，测算经营指标，也可以估算跨境物流和汇率成本。',
    link: '/ecom-calc',
  },
  {
    id: 'open-claw', title: '茶茶 Open Claw', subtitle: '本地 AI 智能体',
    category: 'AI 应用', tags: ['Python', '本地自动化', 'SLFP'],
    description: '在本地运行智能体，为它配置技能和记忆，协助整理文件、处理日常任务。',
    github: 'https://github.com/Eren9523/SLFP',
  },
  {
    id: 'sheet-flow', title: 'SheetFlow', subtitle: '智能表格自动化',
    category: '效率工具', tags: ['Excel', 'SheetJS', '办公自动化'],
    description: '在浏览器里批量匹配 Excel 数据、制作透视表，按需求生成常用公式。',
    link: '/sheet-flow',
  },
  {
    id: 'game-social', title: '第九空间', subtitle: '个人娱乐平台',
    category: '游戏与交互', tags: ['游戏资讯', '社区', '娱乐'],
    description: '把常玩的游戏、平台动态和语音交流入口放到同一个页面。',
    link: '/game-platform',
  },
];
