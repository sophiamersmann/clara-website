import type { ImageMetadata } from "astro";

// Images live in src/assets/images so Astro can resize and convert them at build time.
// Content files refer to them as /images/<file>, the path Pages CMS writes on upload.
const files = import.meta.glob<{ default: ImageMetadata }>("/src/assets/images/*.{jpg,jpeg,png,webp,avif,gif}", {
  eager: true,
});

export function resolveImage(path: string): ImageMetadata {
  const file = files[path.replace(/^\/images\//, "/src/assets/images/")];
  if (!file) {
    throw new Error(`Image ${path} not found. Upload it in Pages CMS or put it in src/assets/images/.`);
  }
  return file.default;
}
