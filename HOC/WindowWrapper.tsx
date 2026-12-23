"use client";

import { useEffect, useRef, type ComponentType } from "react";
import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import { gsap, Draggable } from "@/lib/gsap";
import useWindowStore, { type WindowKey } from "@/store/window";

const MENU_BAR = 36;
const DOCK = 92;
const EDGE = 12;

let cascade = 0;

const isPhone = () => window.matchMedia("(max-width: 639px)").matches;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Centre the window with a small cascade, and always keep it fully on screen. */
const place = (el: HTMLElement) => {
  const step = (cascade++ % 5) * 26 - 52;
  const fit = (value: number, min: number, max: number) => Math.max(min, Math.min(value, Math.max(min, max)));
  const { offsetWidth: w, offsetHeight: h } = el;
  const freeHeight = window.innerHeight - MENU_BAR - DOCK;
  el.style.left = `${fit((window.innerWidth - w) / 2 + step, EDGE, window.innerWidth - w - EDGE)}px`;
  el.style.top = `${fit(MENU_BAR + (freeHeight - h) / 2 + step, MENU_BAR + EDGE, window.innerHeight - DOCK - h)}px`;
};

const WindowWrapper = <P extends object>(Component: ComponentType<P>, windowKey: WindowKey, label: string) => {
  const Wrapped = (props: P) => {
    const { isOpen, isMinimized, isMaximized, zIndex } = useWindowStore((s) => s.windows[windowKey]);
    const focusWindow = useWindowStore((s) => s.focusWindow);
    const ref = useRef<HTMLElement | null>(null);
    const shown = useRef({ open: false, minimized: false });

    useGSAP(() => {
      const el = ref.current;
      if (!el) return;
      const was = shown.current;
      shown.current = { open: isOpen, minimized: isMinimized };
      const seconds = (n: number) => (reducedMotion() ? 0 : n);
      gsap.killTweensOf(el);

      if (!isOpen) {
        gsap.set(el, { display: "none" });
        return;
      }

      if (isMinimized) {
        gsap.to(el, {
          scale: 0.15,
          opacity: 0,
          transformOrigin: "50% 100%",
          duration: seconds(0.3),
          ease: "power2.in",
          onComplete: () => void gsap.set(el, { display: "none" }),
        });
        return;
      }

      gsap.set(el, { display: "flex" });
      if (!was.open) {
        gsap.set(el, { x: 0, y: 0, scale: 1 });
        place(el);
      }
      if (!was.open || was.minimized) {
        gsap.fromTo(
          el,
          { scale: was.minimized ? 0.15 : 0.92, opacity: 0, transformOrigin: was.minimized ? "50% 100%" : "50% 50%" },
          { scale: 1, opacity: 1, duration: seconds(0.32), ease: "power3.out" },
        );
      }
    }, [isOpen, isMinimized]);

    // Dragging is limited to the title bar, so text inside windows can be selected.
    // A plain effect, because useGSAP's cleanup would also rewind the window's position.
    useEffect(() => {
      const el = ref.current;
      const header = el?.querySelector(".window-header");
      if (!el || !header || !isOpen || isMaximized || isPhone()) return;

      const [drag] = Draggable.create(el, {
        trigger: header,
        zIndexBoost: false,
        onPress() {
          // The title bar can never leave the screen.
          const { offsetLeft: l, offsetTop: t, offsetWidth: w } = el;
          this.applyBounds({
            minX: 120 - w - l,
            maxX: window.innerWidth - 120 - l,
            minY: MENU_BAR - t,
            maxY: window.innerHeight - DOCK - 40 - t,
          });
        },
      });
      return () => {
        drag.kill();
      };
    }, [isOpen, isMaximized]);

    return (
      <section
        id={windowKey}
        ref={ref}
        role="dialog"
        aria-label={label}
        onPointerDownCapture={() => focusWindow(windowKey)}
        style={{ zIndex, display: "none" }}
        className={clsx("window", isMaximized && "is-maximized")}
      >
        <Component {...props} />
      </section>
    );
  };

  Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || "Component"})`;
  return Wrapped;
};

export default WindowWrapper;
