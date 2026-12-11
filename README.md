# opc-nanjing-starter

48 小时黑客松极简启动模板 —— 软件谷首届 OPC 黑客松（南京），2026-12-19 — 20。

> 这只是一个工具模板，不是参赛项目。题目 12 月 19 日上午现场才公布，
> 现场拿到题目后，用这个模板在几分钟内搭起一个能跑的 Demo 骨架。

## 3 分钟上手

```bash
npm install
npm run dev      # 本地开发 http://localhost:5173
npm run build    # 打包，产物在 dist/，直接丢到任意静态托管即可
npm run preview  # 本地预览打包结果
```

部署建议：`dist/` 拖到 Vercel / Netlify / GitHub Pages，拿到可运行链接，
12 月 21 日 12:00 前随录屏一起提交。

## 目录

```
index.html                  # 页面入口，改标题从这里开始
src/main.js                 # 入口逻辑，示例数据删掉换成你的
src/style.css               # 极简样式
src/components/DataTable.js # 数据表：columns + rows，数值列点表头排序
src/components/Form.js      # 表单：输入即自动存 localStorage
src/lib/storage.js          # localStorage 小助手 load / save / remove
```

## 现场 48 小时建议流程

1. 读题 30 分钟：先定「一个能跑的核心功能」，砍掉一切次要功能。
2. 第 1 小时：改标题、删示例数据、把核心流程跑通（哪怕很丑）。
3. 中间：加表格/表单展示数据；能跑 > 好看。
4. 最后 2 小时：录屏（展示完整操作流程）、部署拿链接、检查提交材料。
5. 12 月 21 日 12:00 前提交录屏 + 可运行链接（或代码仓库）。

## 技术

- Vite 6 + 原生 JS，无框架依赖，安装快、构建快，出问题好排错。
- 零后端：数据先放本地 / localStorage；需要后端时再接 API。
