import variants from "../data/imageVariants.json";

/* An <img> that prefers resized WebP copies when scripts/make-images.mjs has
   made them. The original stays the fallback src, so nothing breaks for an
   image without variants. */
export default function Picture({ src, sizes = "(min-width: 1120px) 520px, 100vw", alt, ...rest }) {
  const list = variants[src];
  const img = <img src={src} alt={alt} {...rest} />;
  if (!list || list.length === 0) return img;
  return (
    <picture>
      <source type="image/webp" srcSet={list.map((v) => `${v.src} ${v.w}w`).join(", ")} sizes={sizes} />
      {img}
    </picture>
  );
}
