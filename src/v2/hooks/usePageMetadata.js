import { useEffect } from "react";

const SITE = "https://akachi.cc";
const DEFAULT_TITLE = "Joshua Avoaja, product engineer";
const DEFAULT_DESCRIPTION =
  "Joshua Avoaja is a product engineer and the co-founder and CTO of UseAzza. 12,000+ people use Azza, with $20M+ in gross on-chain activity.";

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith("link") ? "link" : "meta");
    const [, key, name] = selector.match(/\[(\w+)="([^"]+)"\]/);
    el.setAttribute(key, name);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/* Per-route title, description and canonical URL. The static tags in
   index.html are the fallback for crawlers that do not run scripts. */
export default function usePageMetadata({ title, description = DEFAULT_DESCRIPTION, path = "/" }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | Joshua Avoaja` : DEFAULT_TITLE;
    const url = SITE + path;
    document.title = fullTitle;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('link[rel="canonical"]', "href", url);
  }, [title, description, path]);
}
