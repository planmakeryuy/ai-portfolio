# AI 手作集

记录我用 AI 做过的项目的个人作品集，使用 Astro + Tailwind CSS 构建，托管在 GitHub Pages。

- 线上地址：https://planmakeryuy.github.io/ai-portfolio/
- 仓库地址：https://github.com/planmakeryuy/ai-portfolio

## 本地开发

```bash
pnpm install
pnpm dev      # http://localhost:4321/ai-portfolio/
pnpm build    # 产物输出到 dist/
pnpm preview  # 预览构建产物
```

## 修改内容

- 作品列表、记录时间线：`src/data/projects.ts`
- 首页结构：`src/pages/index.astro`
- 页头、页脚、主题切换：`src/layouts/Base.astro`
- 配色与字体：`src/styles/global.css`

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages（见 `.github/workflows/deploy.yml`）。
