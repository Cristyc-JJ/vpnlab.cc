import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles');
  return rss({
    title: '网梯实验室（vpnlab.cc）',
    description: '2026-2027机场推荐、机场品牌评测、梯子与VPN指南、客户端教程与网络知识库',
    site: context.site ?? 'https://vpnlab.cc',
    items: articles.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.pubDate),
      description: post.data.description,
      link: `/articles/${post.id}/`,
    })),
  });
}
