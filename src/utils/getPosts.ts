import { getCollection } from 'astro:content';

export async function getPosts() {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => {
    return new Date(b.data.date).getTime() - new Date(a.data.date).getTime();
  });
}

export async function getPostBySlug(slug: string) {
  const posts = await getPosts();
  return posts.find(post => post.slug === slug);
}

export function getAllTags(posts: ReturnType<typeof getPosts> extends Promise<infer T> ? T : never) {
  const tags = new Set<string>();
  posts.forEach(post => {
    if (post.data.tags) {
      post.data.tags.forEach(tag => tags.add(tag));
    }
  });
  return Array.from(tags).sort();
}

