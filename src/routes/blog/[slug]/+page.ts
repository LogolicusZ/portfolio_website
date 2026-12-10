import { error } from '@sveltejs/kit';
import { slugFromPath, type PostModule } from '$lib/utils/posts';

const modules = import.meta.glob<PostModule>('/src/lib/posts/*.md');

export async function load({ params }) {
  const path = `/src/lib/posts/${params.slug}.md`;
  if (!(path in modules)) throw error(404, `Not found: ${params.slug}`);
  const mod = await modules[path]();
  if (mod.metadata.draft) throw error(404, `Not found: ${params.slug}`);
  return { content: mod.default, meta: mod.metadata };
}

// Drafts are left out so they are not prerendered and published.
export async function entries() {
  const posts = await Promise.all(
    Object.entries(modules).map(async ([path, load]) => ({
      slug: slugFromPath(path),
      draft: (await load()).metadata.draft
    }))
  );
  return posts.filter((p) => !p.draft).map(({ slug }) => ({ slug }));
}
