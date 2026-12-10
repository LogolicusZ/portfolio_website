import type { Component } from "svelte";

export type PostMeta = {
  title: string;
  date: string;
  description?: string;
  draft?: boolean;
  banner?: { path: string; alt: string; width?: number; height?: number };
};

export type PostModule = { default: Component; metadata: PostMeta };

/** "/src/lib/posts/juna.md" -> "juna" */
export const slugFromPath = (path: string) =>
  path.slice(path.lastIndexOf("/") + 1).replace(/\.md$/, "");

// Explicit locale: a bare toLocaleDateString() formats with the server's
// locale during prerender and the visitor's on hydration, which mismatch.
export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
