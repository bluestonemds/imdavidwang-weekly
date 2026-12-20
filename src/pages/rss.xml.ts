import { getCollection } from 'astro:content';

function escapeXml(value: string) {
  return value.replace(/[<>&"']/g, (character) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[character]!);
}

export async function GET({ site }: { site?: URL }) {
  const base = site ?? new URL('https://imdavidwang-weekly.pages.dev');
  const issues = (await getCollection('issues')).sort((a,b) => b.data.number - a.data.number);
  const items = issues.map(({ id, data }) => {
    const url = new URL('/issues/' + id + '/', base).href;
    return `<item><title>${escapeXml(data.title)}</title><link>${escapeXml(url)}</link><guid>${escapeXml(url)}</guid><description>${escapeXml(data.description)}</description><pubDate>${data.date.toUTCString()}</pubDate></item>`;
  }).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>David Wang 的个人周刊</title><link>${escapeXml(base.href)}</link><description>记录每周值得关注的信息、技术和想法。</description><language>zh-CN</language>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
