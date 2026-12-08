<script lang="ts">
  import IndexEntry from '$lib/components/IndexEntry.svelte';
  import { formatDate } from '$lib/utils/posts';

  let { data } = $props();
</script>

<svelte:head>
  <title>Blog — logolicusz</title>
</svelte:head>

<section class="pb-8">
  <h1 class="sr-only">Blog</h1>

  <div class="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
    {#each data.posts as post, i (post.slug)}
      <IndexEntry
        href="/blog/{post.slug}"
        title={post.title}
        description={post.description}
        meta={post.date ? formatDate(post.date) : ''}
        image={post.banner ?? null}
        delay={i * 80}
        priority={i === 0}
      />
    {/each}
  </div>
</section>
