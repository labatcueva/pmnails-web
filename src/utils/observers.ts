

type ViewportCallback = () => void;

interface ObserverOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function observeWhenVisible(
  elementId: string,
  callback: ViewportCallback,
  options: ObserverOptions = {}
): (() => void) | null {
  const { threshold = 0.2, rootMargin = "0px", once = true } = options;

  if (typeof document === "undefined") return null;

  const element = document.getElementById(elementId);
  if (!element) return null;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          callback();
          if (once) {
            observer.unobserve(entry.target);
          }
        }
      });
    },
    { threshold, rootMargin }
  );

  observer.observe(element);

  return () => {
    observer.disconnect();
  };
}

export function trackWhenVisible(
  sectionId: string,
  sectionName: string,
  category?: string
): (() => void) | null {

  return observeWhenVisible(sectionId, () => {
    if (typeof window !== "undefined" && window.umami) {
      window.umami.track((props) => ({
        ...props,
        name: `view_${sectionName}`,
        data: category ? { category } : undefined,
        url: window.location.pathname,
      }));
    }
  });
}

export function setupSectionObservers(
  sectionConfig: Array<{
    id: string;
    name: string;
    category?: string;
  }>
): (() => void)[] {
  const cleanups: (() => void)[] = [];

  if (typeof document === "undefined") return cleanups;

  sectionConfig.forEach(({ id, name, category }) => {
    const cleanup = trackWhenVisible(id, name, category);
    if (cleanup) cleanups.push(cleanup);
  });

  return cleanups;
}
