type ObserverCallback = (isIntersecting: boolean) => void;

interface SharedObserverEntry {
  observer: IntersectionObserver;
  callbacks: Map<Element, { cb: ObserverCallback; once: boolean }>;
}

const observers = new Map<number, SharedObserverEntry>();

function getSharedObserver(threshold: number): SharedObserverEntry {
  let entry = observers.get(threshold);
  if (!entry) {
    const callbacks = new Map<Element, { cb: ObserverCallback; once: boolean }>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const item of entries) {
          const target = callbacks.get(item.target);
          if (!target) continue;
          if (item.isIntersecting) {
            target.cb(true);
            if (target.once) {
              observer.unobserve(item.target);
              callbacks.delete(item.target);
            }
          } else if (!target.once) {
            target.cb(false);
          }
        }
      },
      { threshold }
    );
    entry = { observer, callbacks };
    observers.set(threshold, entry);
  }
  return entry;
}

export function observeElement(
  element: Element,
  threshold: number,
  once: boolean,
  cb: ObserverCallback
): () => void {
  const { observer, callbacks } = getSharedObserver(threshold);
  callbacks.set(element, { cb, once });
  observer.observe(element);

  return () => {
    observer.unobserve(element);
    callbacks.delete(element);
  };
}
