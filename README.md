# 我的博客

基于 Astro 官方博客模板，使用 Markdown / MDX 写文章，GitHub Actions 自动发布到 GitHub Pages。

## 本地预览

需要 Node.js 22.23.4 或更高版本。首次使用先安装依赖：

```powershell
cd D:\blog-new
npm.cmd install
npm.cmd run dev
```

按终端提示打开预览地址（通常是 `http://localhost:4321/blog-new/`），按 `Ctrl+C` 停止。
Windows PowerShell 如果限制运行 `npm.ps1`，使用上面的 `npm.cmd` 即可。

## 写文章

在 `src\content\blog` 里新建 `.md` 文件，例如 `my-new-post.md`：

```markdown
---
title: '文章标题'
description: '文章简介'
pubDate: 2026-11-27
---

这里开始写正文，支持 Markdown。
```

文件名会成为文章链接的一部分，建议使用英文、数字和连字符。`pubDate` 写文章日期；
可选的 `updatedDate` 用于显示更新日期。发布前先本地预览。

修改网站名称和简介：`src\consts.ts`；修改关于页面：`src\pages\about.astro`。

## 添加相册照片

将有权使用的 JPG、JPEG、PNG、WebP 或 AVIF 照片放入 `src\assets\photos`，
相册页面会自动显示，点击照片可查看原图。文件名（不含扩展名）作为照片标题，
其中连字符和下划线会显示为空格；照片按文件名排序。添加、修改或删除照片后，
提交并推送到 `main`，网站会重新构建发布。

## 自定义粉色主题

全站配色在 `src\styles\global.css` 顶部的 CSS 变量中调整；首页欢迎区在
`src\pages\index.astro`，导航和页脚装饰分别在 `src\components\Header.astro` 和
`src\components\Footer.astro`。如需添加角色图片，请使用自己有权使用的素材。
网站图标位于 `public\site-icon.png`、`public\favicon.ico` 和
`public\apple-touch-icon.png`，替换时请保持相应格式和尺寸。

## 发布到 GitHub

默认按独立仓库 `ZhaoFlowerFlower/blog-new` 配置，发布地址为
`https://zhaoflowerflower.github.io/blog-new/`，不会覆盖旧站。按下面操作：

1. 在 GitHub 创建一个名为 `blog-new` 的**空仓库**，不要初始化 README、`.gitignore` 或许可证。
2. 在仓库的 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。
3. 在 PowerShell 中执行：

   ```powershell
   cd D:\blog-new
   git add .
   git commit -m "Create blog"
   git remote add origin https://github.com/ZhaoFlowerFlower/blog-new.git
   git push -u origin main
   ```

4. 在仓库的 **Actions** 页面查看部署，成功后访问上面的地址。此后新增或修改文章，只需提交并推送到 `main`，会自动重新发布。

如果仓库名或 GitHub 用户名不同，发布前请修改 `astro.config.mjs` 中的 `site` 和 `base`，并相应调整远程仓库地址。`base` 应为项目仓库名（如 `/blog-new`）；如果以后要把新博客放到 `用户名.github.io` 根地址，设为 `/`，并先确认愿意替换旧站。

本地检查生产构建：`npm.cmd run build`，输出目录是 `dist`，不需要提交该目录。
