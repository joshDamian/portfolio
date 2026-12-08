import { useEffect } from "react";

const ORIGIN = "https://akachi.cc";

function setMeta(selector, attribute, value) {
  let element = document.head.querySelector(selector);
  const created = !element;
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  const previous = element.getAttribute(attribute);
  element.setAttribute(attribute, value);
  return () => {
    if (created) element.remove();
    else if (previous == null) element.removeAttribute(attribute);
    else element.setAttribute(attribute, previous);
  };
}

export default function usePageMetadata({ title, description, path }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    const canonicalUrl = `${ORIGIN}${path}`;
    const cleanups = [
      setMeta('meta[name="description"]', "content", description),
      setMeta('meta[property="og:title"]', "content", title),
      setMeta('meta[property="og:description"]', "content", description),
      setMeta('meta[property="og:url"]', "content", canonicalUrl),
      setMeta('meta[property="twitter:title"]', "content", title),
      setMeta('meta[property="twitter:description"]', "content", description),
      setMeta('meta[property="twitter:url"]', "content", canonicalUrl),
    ];
    let canonical = document.head.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonical;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    const previousCanonical = canonical.href;
    canonical.href = canonicalUrl;
    return () => {
      document.title = previousTitle;
      cleanups.reverse().forEach((cleanup) => cleanup());
      if (createdCanonical) canonical.remove();
      else canonical.href = previousCanonical;
    };
  }, [title, description, path]);
}
