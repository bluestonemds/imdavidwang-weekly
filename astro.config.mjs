import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';
import { unified } from '@astrojs/markdown-remark';

if (existsSync('.env')) process.loadEnvFile('.env');
const ossBase = process.env.OSS_BASE_URL;

function visit(node, type, callback) {
  if (node.type === type) callback(node);
  for (const child of node.children ?? []) visit(child, type, callback);
}

function remarkOssImages() {
  return (tree) => {
    visit(tree, 'image', (image) => {
      if (!image.url.startsWith('oss:')) return;
      if (!ossBase) throw new Error('请先配置 OSS_BASE_URL，再使用 oss: 图片路径。');
      const base = new URL(ossBase.endsWith('/') ? ossBase : ossBase + '/');
      if (base.protocol !== 'https:' || base.username || base.password || base.search || base.hash) {
        throw new Error('OSS_BASE_URL 必须是公开的 HTTPS 图片访问地址。');
      }
      const path = image.url.slice(4).replace(/^\/+/, '');
      const url = new URL(path, base);
      if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) {
        throw new Error('OSS 图片路径必须位于 OSS_BASE_URL 下。');
      }
      image.url = url.href;
    });
  };
}

function rehypeLazyImages() {
  return (tree) => {
    visit(tree, 'element', (element) => {
      if (element.tagName !== 'img') return;
      element.properties ??= {};
      element.properties.loading ??= 'lazy';
      element.properties.decoding ??= 'async';
    });
  };
}

export default defineConfig({
  site: 'https://weekly.imdavidwang.me',
  output: 'static',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkOssImages],
      rehypePlugins: [rehypeLazyImages],
    }),
  },
});
