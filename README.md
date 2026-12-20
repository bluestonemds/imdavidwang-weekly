# David Wang 的个人周刊

使用 Astro 构建的静态周刊，支持 Markdown、RSS、搜索、深色主题和移动端。

## 本地开发

```bash
npm ci
npm run dev
npm run build
```

## 发布新一期

在 `src/content/issues/` 下创建新的 Markdown 文件（例如 `002.md`），参照首期填写标题、期号、日期、简介和标签，再编写正文。首页归档和 RSS 会自动更新。

## Cloudflare Pages

项目名称为 `imdavidwang-weekly`，生产分支 `main`，构建命令 `npm run build`，输出目录 `dist`。Cloudflare Pages 已绑定 GitHub 仓库，推送 main 分支会自动部署。也可以使用 `npm run deploy`（需要已登录 Wrangler）。

默认生产地址为 https://imdavidwang-weekly.pages.dev。
