<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/c7b20e03-99be-48db-b0ea-99ca2b3f361c

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## 企鹅站台的作品维护

项目区在 [eren9523.fun/#projects](https://eren9523.fun/#projects)。作品和链接集中在 [src/projects.ts](src/projects.ts)，首页默认显示前六项。分类、搜索、列表和统计共用这份清单。

1. 从 `main` 最新版本开始编辑。在 `PROJECTS` 中加一条记录，使用唯一的 `id`，并从 `categories` 中选择分类。用 `link` 指向演示页或站内路由，`github` 仅填写已公开的源码地址。
2. 有封面时把横版 WebP 放在 `public/portfolio/`，将不含扩展名的文件名填入 `image`。无封面时自动使用图标。用 `access` 说明配对、设备等使用条件。
3. 运行 `npx tsx scripts/check-projects.ts`，核对重复入口、分类、站内路由和封面。加 `--github` 可只读列出尚未关联的 GitHub 公开仓库，忽略已有副本、个人主页、分叉和归档仓库。Cloudflare 独立站点及私有仓库的公开演示地址需手动核对。
4. 运行 `npx tsc --noEmit` 和 `npm run build`，检查界面及实际入口。提交到主分支后，查看 Cloudflare Pages 的部署结果。若在 AI Studio 中继续编辑，先与 GitHub 的最新代码对齐，避免旧稿覆盖主站。
