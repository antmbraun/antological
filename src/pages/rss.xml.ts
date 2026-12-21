import rss from '@astrojs/rss';
import { getPosts } from '../utils/getPosts';
import { SITE } from '../config';

export async function GET() {
  const posts = await getPosts();
  
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: SITE.siteUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description || '',
      pubDate: new Date(post.data.date),
      link: `/${post.slug}`,
    })),
  });
}

