<script lang="ts">
  import type { ResolvedPathname } from "$app/types";
  import { inview } from "$lib/utils/inview";

  type Image = { path: string; alt: string; width?: number; height?: number };

  let {
    href,
    title,
    description = "",
    meta = "",
    image = null,
    delay = 0,
    priority = false,
    cta = "Read me",
    shaded = true,
  }: {
    href: ResolvedPathname;
    title: string;
    description?: string;
    meta?: string;
    image?: Image | null;
    delay?: number;
    priority?: boolean;
    /** Text revealed over the image on hover/focus. */
    cta?: string;
    /** Darken the image slightly before hover. */
    shaded?: boolean;
  } = $props();
</script>

<a {href} use:inview={delay} class="reveal unset-link group block no-underline md:odd:last:col-span-2 md:odd:last:mx-auto md:odd:last:w-[calc(50%-0.375rem)] text-left">
  {#if image}
    <div class="relative overflow-hidden rounded-sm">
      <img
        src={image.path}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        fetchpriority={priority ? "high" : undefined}
        class="aspect-video w-full object-cover"
      />

      <!-- Optionally darkened by default so the text reads; darkens further
           on hover/focus and reveals the call to action. -->
      <div
        class="absolute inset-0 flex items-center justify-center {shaded ? 'bg-black/30' : 'bg-black/0'} transition-colors duration-300 group-hover:bg-black/60 group-focus-visible:bg-black/60"
      >
        <span
          class="font-mono text-sm tracking-widest text-white uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {cta}
        </span>
      </div>

      <div
        class="absolute inset-x-0 top-0 bg-linear-to-b from-black/50 to-transparent p-3 pb-8 text-white"
      >
        <h2 class="font-spire text-5xl leading-[1.1] tracking-tight sm:text-6xl md:text-4xl lg:text-5xl">
          {title}
        </h2>

        {#if description}
          <p class="mt-1 max-w-md font-mono text-xs leading-snug text-white/80 uppercase sm:text-sm">{description}</p>
        {/if}
        {#if meta}
          <p class="mt-1 font-mono text-xs leading-snug text-white/80 uppercase sm:text-sm">{meta}</p>
        {/if}
      </div>
    </div>
  {:else}
    <!-- Text-only fallback for posts without a banner. -->
    <div class="mt-5 flex items-start justify-between gap-6">
      <h2
        class="font-spire text-5xl leading-none tracking-tight decoration-1 underline-offset-[0.15em] group-hover:underline sm:text-7xl"
      >
        {title}
      </h2>

      <div class="min-w-0 text-right">
        {#if meta}
          <p class="text-xs text-neutral-500 uppercase sm:text-base">{meta}</p>
        {/if}
        {#if description}
          <p class="mt-2 max-w-sm text-sm text-pretty text-neutral-500 sm:mt-4 sm:text-xl">{description}</p>
        {/if}
      </div>
    </div>
  {/if}
</a>
