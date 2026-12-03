# Hermes Agent · Landing Page

Hermes Agent 官网的 Vue 3 前端复刻，实现了首页的完整结构：导航、Hero、桌面端下载、功能特性、FAQ、套餐对比与页脚，并还原了原站的视差滚动、卡片揭示与页面过渡动效。

![Hermes Agent 首页预览](docs/preview.png)

<details>
<summary>整页预览</summary>

![Hermes Agent 首页整页预览](docs/preview-full.jpg)

</details>

## 技术栈

| 依赖 | 版本 | 用途 |
| --- | --- | --- |
| Vue | 3.5 | `<script setup>` 单文件组件 |
| TypeScript | 6.0 | 组件与数据层类型约束 |
| Vite | 8.0 | 开发服务器与生产构建 |
| Tailwind CSS | 3.4 | 原子化布局与主题变量 |
| Lenis | 1.3 | 平滑滚动（`lerp: 0.09`） |

## 快速开始

环境要求：Node.js `^20.19.0 || >=22.12.0`。

```bash
# 安装依赖
pnpm install

# 启动开发服务器（默认 http://localhost:5173）
pnpm dev

# 类型检查 + 生产构建，产物输出到 dist/
pnpm build

# 本地预览构建产物
pnpm preview
```

## 页面结构

```
src/
├─ App.vue                      # 页面骨架，按顺序装配各区块
├─ main.ts                      # 入口
├─ style.css                    # 全局设计变量（颜色、字号、边框、噪点底纹）
├─ composables/
│  └─ useHermesMotion.ts        # 滚动动效总控
└─ components/hermes/
   ├─ data.ts                   # 资源路径常量与文案数据
   ├─ HermesNav.vue             # 顶部导航
   ├─ HermesHero.vue            # 首屏 + 终端安装命令
   ├─ HermesDesktop.vue         # 桌面端下载与演示视频
   ├─ HermesFeatures.vue        # 六项功能特性
   ├─ HermesFaq.vue             # 常见问题
   ├─ HermesPortal.vue          # 套餐对比表
   ├─ HermesFooter.vue          # 品牌页脚
   └─ NousFooter.vue            # 站点导航页脚
```

## 资源本地化

原站图片、视频与字体托管在 `nousresearch.com` 与 Google Fonts 的 CDN 上，在部分网络环境下无法直连。本项目已将全部静态资源下载到本地，**页面在完全离线的状态下也能正常渲染**：

```
public/
├─ assets/hermes/
│  ├─ agent/     # 功能图、Hero 图、平台图与图标（webp / svg）
│  ├─ landing/   # 页脚徽标
│  └─ hermes-desktop.mp4
└─ fonts/        # 三个字族的 woff2 与改写后的 fonts.css
```

后续若新增页面并引用了外部资源，同样把文件放进 `public/`，再把 `data.ts` 中的 `ASSET_BASE`、`HERMES_VIDEO` 与 `HermesFooter.vue` 中的 `NOUS_BASE` 指向本地路径即可。

代码中保留的 `nousresearch.com` 链接均为页内超链接（导航、文档、Portal、安装命令），只影响点击跳转，不参与渲染。

## 说明

本项目为学习与练习用途的前端复刻，原站由 [Nous Research](https://nousresearch.com) 制作，页面文案与视觉素材版权归其所有。
