import { slugFromPath, type PostModule } from '$lib/utils/posts';

export async function load() {
  const modules = import.meta.glob<PostModule>('/src/lib/posts/*.md', { eager: true });
  const posts = Object.entries(modules)
    .map(([path, mod]) => ({
      slug: slugFromPath(path),
      ...mod.metadata
    }))
    .filter((p) => !p.draft)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
  return { posts };
}
