import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '../data/site.js';

const { name, description } = site;

const normalizeBaseUrl = (url = '/') => {
  const cleaned = url.trim();
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
};

const toRssItem = ({
  id,
  data: { title, description: itemDesc, pubDate, category, tags = [], author },
}) => ({
  title,
  description: itemDesc,
  pubDate,
  link: `blog/${id}/`,
  categories: [category, ...tags].filter(Boolean),
  ...(author ? { author } : {}),
});

export const GET = async (context) => {
  const baseUrl = normalizeBaseUrl(import.meta.env.BASE_URL);
  const siteUrl = new URL(
    baseUrl,
    context.site ?? import.meta.env.PUBLIC_SITE_URL,
  );

  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );

  return rss({
    title: name,
    description,
    site: siteUrl,
    items: posts.map(toRssItem),
    customData: `<language>en-us</language>`,
    trailingSlash: true,
  });
};
