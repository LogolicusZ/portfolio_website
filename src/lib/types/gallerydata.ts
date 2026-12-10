import type { Asset } from '$app/types';

interface Image {
  alt: string;
  // A file under static/ (editors autocomplete these paths).
  src: Asset;
  width: number;
  height: number;
  // Hairline border for images whose edges blend into the page.
  outline?: boolean;
}

export type { Image };
