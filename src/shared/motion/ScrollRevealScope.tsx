import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

type RevealVariant = "fade-in" | "fade-up" | "fade-left" | "fade-right" | "scale-in";

/**
 * Observe les sections éditoriales et les éléments marqués pour une seule
 * apparition. Les contrôles, formulaires et zones fixes restent stables.
 */
export function ScrollRevealScope({
  children,
  autoSections = false,
}: {
  children: ReactNode;
  autoSections?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const registered = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.dataset.revealed = "true";
          observer.unobserve(element);
          registered.delete(element);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    function register() {
      if (!root) return;
      const selector = autoSections
        ? "section, [data-scroll-reveal]"
        : "[data-scroll-reveal]";
      root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
        if (element.dataset.scrollReveal === "off") return;
        if (element.closest("nav, [role='dialog'], [data-motion-static]")) return;
        if (
          autoSections &&
          element.tagName === "SECTION" &&
          (!element.hasAttribute("data-scroll-reveal") ||
            element.dataset.revealAuto === "true") &&
          element.parentElement?.closest("section")
        ) return;
        if (element.dataset.revealed === "true" || registered.has(element)) return;
        if (!element.dataset.scrollReveal) {
          element.dataset.scrollReveal = "fade-up";
          element.dataset.revealAuto = "true";
        }
        element.dataset.revealReady = "true";
        registered.add(element);
        try {
          observer.observe(element);
        } catch {
          element.dataset.revealed = "true";
          registered.delete(element);
        }
      });
    }

    register();
    let pendingFrame = 0;
    const queueRegister = () => {
      if (pendingFrame) return;
      pendingFrame = window.requestAnimationFrame(() => {
        pendingFrame = 0;
        register();
      });
    };
    const mutationObserver = typeof MutationObserver === "undefined"
      ? undefined
      : new MutationObserver(queueRegister);
    mutationObserver?.observe(root, { childList: true, subtree: true });

    return () => {
      mutationObserver?.disconnect();
      if (pendingFrame) window.cancelAnimationFrame(pendingFrame);
      observer.disconnect();
      for (const element of registered) {
        const item = element as HTMLElement;
        delete item.dataset.revealReady;
      }
    };
  }, [autoSections, pathname]);

  return <div ref={rootRef} className="contents">{children}</div>;
}

export function ScrollReveal({
  children,
  variant = "fade-up",
  className,
  delay = 0,
}: {
  children: ReactNode;
  variant?: RevealVariant;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      data-scroll-reveal={variant}
      className={className}
      style={{ "--reveal-delay": `${Math.max(0, delay)}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
