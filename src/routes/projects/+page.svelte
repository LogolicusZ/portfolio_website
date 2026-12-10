<script lang="ts">
  import { resolve } from '$app/paths';
  import IndexEntry from '$lib/components/IndexEntry.svelte';

  let { data } = $props();
</script>

<svelte:head>
  <title>Projects — logolicusz</title>
</svelte:head>

<section class="pb-8">
  <h1 class="sr-only">Projects</h1>

  <div class="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
    {#each data.projects as project, i (project.slug)}
      <IndexEntry
        href={resolve(`/projects/${project.slug}`)}
        title={project.title}
        description={project.description}
        image={project.banner}
        delay={i * 80}
        priority={i === 0}
        cta="Have a look"
        shaded={false}
      />
    {/each}
  </div>
</section>
