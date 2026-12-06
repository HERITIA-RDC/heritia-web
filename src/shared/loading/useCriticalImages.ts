import { useEffect, useState } from "react";

type ImageResult = "loaded" | "failed";
const cache = new Map<string, Promise<ImageResult>>();

export function preloadImage(src: string): Promise<ImageResult> {
  const existing = cache.get(src);
  if (existing) return existing;
  const request = new Promise<ImageResult>((resolve) => {
    const image = new Image();
    let settled = false;
    const finish = (result: ImageResult) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      image.onload = null;
      image.onerror = null;
      resolve(result);
    };
    // Une ressource bloquée ne doit pas retenir la page indéfiniment.
    const timeout = window.setTimeout(() => finish("failed"), 10000);
    image.onload = () => finish("loaded");
    image.onerror = () => finish("failed");
    image.src = src;
    if (image.complete) finish(image.naturalWidth ? "loaded" : "failed");
  });
  cache.set(src, request);
  return request;
}

export function useCriticalImages(sources: readonly string[]) {
  const key = sources.filter(Boolean).join("\u0000");
  const [result, setResult] = useState<{
    key: string;
    failed: string[];
  } | null>(null);

  useEffect(() => {
    let active = true;
    const unique = [...new Set(key ? key.split("\u0000") : [])];
    Promise.all(
      unique.map(async (src) => ({ src, status: await preloadImage(src) })),
    ).then((images) => {
      if (active)
        setResult({
          key,
          failed: images
            .filter((image) => image.status === "failed")
            .map((image) => image.src),
        });
    });
    return () => {
      active = false;
    };
  }, [key]);

  return {
    ready: result?.key === key,
    failed: result?.key === key ? result.failed : [],
  };
}
