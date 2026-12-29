# Recharts · React 的声明式图表库

一个以图表为主角的产品主页：整页图表全部由 Recharts 真实渲染，可悬停、可拖动、可读屏。

```bash
pnpm install
pnpm dev      # 本地开发
pnpm build    # 产出 dist
pnpm check    # 格式、Lint、类型
```

- 技术栈：Vite+（vite-plus 1.12.0）+ React 19 + pnpm 12.31.0，Node.js 26.15.1
- 页面结构：[`src/App.tsx`](src/App.tsx)，示例数据在 [`src/data/dataset.ts`](src/data/dataset.ts)
- 部署：推送到 `main` 后由 GitHub Actions 构建并发布到 GitHub Pages（产物目录 `dist`）
