# 🌷 Tulip Garden

一座会呼吸的小花园：纯静态单页，无构建、无依赖，双击 `index.html` 就能看。

## 内容

- **花语收藏** —— 三张跟随光斑的玻璃卡片
- **雨天限定** —— CSS 绘制的落雨玻璃窗
- **甜点清单** —— 可点选的小账本
- **留言板** —— 只写进你自己的 `localStorage`，不上传任何数据
- 飘落花瓣、滚动渐显、`prefers-reduced-motion` 友好

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 部署

- **GitHub Pages**：推送到 `main` 即由 `.github/workflows/pages.yml` 自动发布。
- **Cloudflare Pages**：构建命令留空，输出目录填 `/`（或 `.`），纯静态直接上传即可。

## 结构

```
index.html            页面结构
styles.css            全部样式（暗紫渐变 + 玻璃拟态）
main.js               花瓣、渐显、点单、留言
.github/workflows/    GitHub Pages 自动部署
```
