import { error } from '@sveltejs/kit';
import { slugFromPath, type PostModule } from '$lib/utils/posts';

const modules = import.meta.glob<PostModule>('/src/lib/posts/*.md');

export async function load({ params }) {
  const path = `/src/lib/posts/${params.slug}.md`;
  if (!(path in modules)) throw error(404, `Not found: ${params.slug}`);
  const mod = await modules[path]();
  return { content: mod.default, meta: mod.metadata };
}

export function entries() {
  return Object.keys(modules).map((p) => ({ slug: slugFromPath(p) }));
}
