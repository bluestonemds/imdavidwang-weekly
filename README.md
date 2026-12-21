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

生产地址为 https://weekly.imdavidwang.me，Cloudflare Pages 默认地址为 https://imdavidwang-weekly.pages.dev。

## 阿里云 OSS 图片

将图片上传到自己的 OSS Bucket，使用允许匿名读取的 HTTPS 图片访问域名（推荐自定义域名）。保持上传凭据仅在本地，网站无需 AccessKey。

Markdown 支持两种写法：

```markdown
![图片说明](https://imdavidwang-weekly.oss-cn-beijing.aliyuncs.com/weekly/001/example.jpg)
![图片说明](oss:weekly/001/example.jpg)
```

第二种写法需要设置环境变量 `OSS_BASE_URL`，当前值为 `https://imdavidwang-weekly.oss-cn-beijing.aliyuncs.com/`。在本地可创建被 Git 忽略的 `.env` 文件，在 Cloudflare Pages 的生产和预览环境中设置同名构建环境变量。

图片会直接从 OSS 加载，页面使用懒加载。可按需在图片地址添加 OSS 处理参数，例如 `?x-oss-process=image/resize,w_1200/quality,q_85/format,webp`。
