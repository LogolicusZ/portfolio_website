<script lang="ts">
  import SiteHeader from "$lib/components/SiteHeader.svelte";
  import SiteFooter from "$lib/components/SiteFooter.svelte";
  import "../app.css";
  import { onNavigate } from "$app/navigation";
  let { children } = $props();

  onNavigate((navigation) => {
    if (!document.startViewTransition) return;
    // Only named during the transition: a view-transition-name makes the
    // element a backdrop root, which would stop the nav's blur from seeing
    // the page behind it.
    const root = document.documentElement;
    root.classList.add("vt-nav");
    return new Promise((resolve) => {
      const transition = document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
      transition.finished.finally(() => root.classList.remove("vt-nav"));
    });
  });
</script>

<svelte:head>
  <title>logolicusz</title>
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://logolicusz.com/" />
  <meta property="og:title" content="Home" />
  <meta
    property="og:description"
    content="Hi! Im Logolicus and I like to make stuff!"
  />
  <meta property="og:image" content="/assets/img/preview.avif" />

  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:url" content="https://logolicusz.com/" />
  <meta property="twitter:title" content="Home" />
  <meta
    property="twitter:description"
    content="Hi! Im Logolicus and I like to make stuff!!"
  />
  <meta property="twitter:image" content="/assets/img/preview.avif" />
</svelte:head>

<div class="flex min-h-dvh flex-col scroll-smooth">
  <SiteHeader />

  <main class="mt-block px-gutter flex-1">
    {@render children()}
  </main>

  <SiteFooter />
</div>
