// src/env.d.ts

// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="../.astro/types.d.ts" />

interface Window {
  Alpine: import('alpinejs').Alpine;
}

declare let Alpine: import('alpinejs').Alpine;

declare module '@alpinejs/intersect';
