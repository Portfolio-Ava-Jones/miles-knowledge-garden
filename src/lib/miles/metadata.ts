export function pageHead(name: string, description: string) {
  return {
    meta: [
      { title: `${name} · MILES` },
      { name: "description", content: description },
      { property: "og:title", content: `${name} · MILES` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
