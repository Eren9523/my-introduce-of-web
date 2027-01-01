import { existsSync, readFileSync } from 'node:fs';
import { PROJECTS, categories } from '../src/projects';

const routes = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
const ids = new Set<string>();
const urls = new Set<string>();
const repos = new Set<string>();
const problem = (text: string) => { console.error(text); process.exitCode = 1; };

for (const item of PROJECTS) {
  if (!item.id || ids.has(item.id)) problem('重复或缺失的 ID ' + item.id);
  ids.add(item.id);
  if (!categories.includes(item.category)) problem('未知分类 ' + item.title);
  if (item.image && !existsSync(new URL('../public/portfolio/' + item.image + '.webp', import.meta.url))) {
    problem('缺失封面 ' + item.image);
  }
  if (item.github) repos.add(item.github.toLowerCase());
  for (const link of [item.link, item.github]) {
    if (!link) continue;
    if (urls.has(link)) problem('入口重复 ' + link);
    urls.add(link);
    if (link.startsWith('/')) {
      if (!routes.includes('path="' + link + '"')) problem('未找到站内路由 ' + link);
    } else if (!link.startsWith('https://')) problem('请检查网址 ' + link);
  }
}

console.log(`已核对 ${ids.size} 个项目，${repos.size} 个公开仓库，${urls.size} 个入口。`);

// Optional, read-only reconciliation. Never publish a repository automatically.
if (process.argv.includes('--github')) {
  const ignored = new Set(['eren9523', 'my-introduce-of-web', 'my-introduce-of-web-copy', 'finance-project-copy']);
  let missing = 0;
  for (let page = 1; ; page++) {
    const response = await fetch(`https://api.github.com/users/Eren9523/repos?type=owner&per_page=100&page=${page}`, {
      headers: { Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error('GitHub API ' + response.status);
    const rows = await response.json() as { name: string; html_url: string; archived: boolean; fork: boolean }[];
    for (const repo of rows) {
      if (repo.archived || repo.fork || ignored.has(repo.name.toLowerCase()) || repos.has(repo.html_url.toLowerCase())) continue;
      console.log('待确认是否收录', repo.html_url);
      missing++;
    }
    if (rows.length < 100) break;
  }
  console.log('尚未关联的公开仓库', missing);
}
