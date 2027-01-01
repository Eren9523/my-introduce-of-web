import { ArrowUpRight, Coffee } from 'lucide-react';

export function SupportModule() {
  return (
    <section className="site-width" aria-labelledby="support-title">
      <a href="https://www.ifdian.net/a/eren9523/plan" target="_blank" rel="noopener noreferrer"
        className="support-panel group">
        <img src="/portfolio/penguin.webp" loading="lazy" alt="" width="184" height="184"/>
        <div>
          <h2 id="support-title">请企鹅喝杯咖啡</h2>
          <p>如果这里的作品帮到了你，欢迎在爱发电支持我的下一次创作。</p>
        </div>
        <span><Coffee size={17}/>前往爱发电<ArrowUpRight size={17}/></span>
      </a>
    </section>
  );
}
