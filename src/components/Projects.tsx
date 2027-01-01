import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight, ArrowLeftRight, Bot, ChevronDown, ChevronUp, FileBadge,
  Flame, Gamepad2, Github, Grid2X2, Layers, Leaf, List, MessageSquareText,
  Search, SearchX, Scale, Table2, ChartSpline, X, type LucideIcon,
} from 'lucide-react';
import { categories, PROJECTS, type Category, type Project } from '../projects';

const initialSize = 6;
const motifs: Record<string, LucideIcon> = {
  erenlink: ArrowLeftRight, cert: FileBadge, agriculture: Leaf, 'game-social': Gamepad2,
  'topic-hotlist': Flame, 'open-claw': Bot, 'finance-assistant': Scale,
  'web-agent': MessageSquareText, 'sheet-flow': Table2, 'ecom-calc': ChartSpline,
};

function Cover({ project }: { project: Project }) {
  const Icon = motifs[project.id] || Layers;
  return (
    <div className="work-art" aria-hidden="true">
      {project.image ? (
        <img src={`/portfolio/${project.image}.webp`} loading="lazy" decoding="async" alt="" />
      ) : (
        <div className={`work-motif motif-${project.id}`}>
          <i/><i/><span><Icon strokeWidth={1.65}/></span>
        </div>
      )}
    </div>
  );
}

function Entry({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  const url = project.link ?? project.github;
  const external = !url.startsWith('/');
  const sourceOnly = !project.link;
  const label = sourceOnly ? '查看源码' : (project.access || (external ? '在线体验' : '站内体验'));
  return (
    <motion.article className="work-entry"
      layout={reduce ? false : 'position'}
      initial={reduce ? false : { y: 16, opacity: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px 90px' }}
      transition={{ duration: .44, delay: (index % 3) * .05, ease: [.2, .72, .2, 1],
        layout: { type: 'spring', stiffness: 350, damping: 34 } }}>
      <Cover project={project}/>
      <div className="work-info">
        <div className="work-meta"><span>{project.category}</span><span>{project.subtitle}</span></div>
        <h3>
          <a aria-label={`${project.title}，${label}`} href={url}
            target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
            {project.title}
            <ArrowUpRight className="work-arrow" size={20} aria-hidden="true"/>
          </a>
        </h3>
        <p>{project.description}</p>
        <div className="work-foot">
          <span>{sourceOnly && <Github size={15}/>}{label}</span>
          {project.github && project.link && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              aria-label={`${project.title} 的 GitHub 源码`}><Github size={15}/>源码</a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [category, setCategory] = useState<Category | '全部'>('全部');
  const [query, setQuery] = useState('');
  const [list, setList] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const section = useRef<HTMLElement>(null);
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = PROJECTS.filter(p => {
    if (category !== '全部' && category !== p.category) return false;
    const text = [p.id, p.title, p.subtitle, p.category, p.description, ...p.tags].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
  const foldable = !list && !terms.length && category === '全部' && results.length > initialSize;
  const visible = foldable && !expanded ? results.slice(0, initialSize) : results;

  return (
    <section ref={section} id="projects" className="works" aria-labelledby="projects-title">
      <div className="site-width">
        <div className="works-heading">
          <h2 id="projects-title">个人项目<sup>{PROJECTS.length}</sup></h2>
          <div className="display-tools">
            <div className="work-search">
              <Search size={16} aria-hidden="true"/>
              <input ref={search} aria-label="搜索项目" placeholder="搜索项目" value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => { if (e.key === 'Escape') setQuery(''); }}/>
              {query && <button aria-label="清空搜索" onClick={() => { setQuery(''); search.current?.focus(); }}><X size={16}/></button>}
            </div>
            <div className="view-switch" role="group" aria-label="项目视图">
              <button title="卡片视图" aria-label="卡片视图" aria-pressed={!list} onClick={() => setList(false)}><Grid2X2 size={17}/></button>
              <button title="列表视图" aria-label="列表视图" aria-pressed={list} onClick={() => setList(true)}><List size={19}/></button>
            </div>
          </div>
        </div>
        <div className="work-tabs" role="group" aria-label="项目分类">
          {(['全部', ...categories] as const).map(name => (
            <button key={name} aria-pressed={category === name}
              onClick={() => { setCategory(name); setExpanded(name === '全部'); }}>
              {name}
              {category === name && <motion.span layoutId="active-category" transition={{ type: 'spring', stiffness: 450, damping: 35 }}/>}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">找到 {results.length} 个项目，已展示 {visible.length} 个</p>
        <div className={list ? 'work-list' : 'work-grid'} id="project-results">
          {visible.map((item, index) => <Entry key={item.id} project={item} index={index}/>)}
        </div>
        {!visible.length && (
          <div className="work-empty">
            <SearchX size={30}/><p>当前分类下没有匹配的项目</p>
            <button onClick={() => { setQuery(''); setCategory('全部'); search.current?.focus(); }}>重置筛选</button>
          </div>
        )}
        {foldable && (
          <button className="work-more" aria-expanded={expanded} aria-controls="project-results"
            onClick={() => {
              if (expanded) section.current?.scrollIntoView({ block: 'start' });
              setExpanded(!expanded);
            }}>
            {expanded ? <>收起项目<ChevronUp size={17}/></> : <>查看全部 {PROJECTS.length} 个项目<ChevronDown size={17}/></>}
          </button>
        )}
      </div>
    </section>
  );
}
