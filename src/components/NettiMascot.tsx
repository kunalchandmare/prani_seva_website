"use client";

import { useEffect, useRef, useState } from "react";
import rivePkg from "@rive-app/react-canvas";

// Vite + CommonJS workaround (named exports fail)
const { useRive, Layout, Fit, Alignment } = rivePkg as any;

export function NettiMascot() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [debug, setDebug] = useState("Loading…");

  const { RiveComponent, rive } = useRive({
    src: "/mascot/netti.riv",
    artboard: "netti_ref",
    stateMachines: "NettiController", // note: plural is still accepted in many versions
    autoplay: true,
    autoBind: true,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center,
    }),
    onLoad: () => {
      setDebug("Rive loaded. Artboard + state machine OK.");
      rive?.resizeDrawingSurfaceToCanvas();
    },
    onLoadError: (e: any) => {
      setDebug(`Load error: ${JSON.stringify(e)}`);
    },
  });

  // Simple scroll-driven walking (expects a View Model boolean named isWalking)
  useEffect(() => {
    if (!rive) return;

    const onScroll = () => {
      const scrolling = Math.abs(window.scrollY - (window as any)._lastScroll || 0) > 2;
      (window as any)._lastScroll = window.scrollY;

      try {
        const vmi = rive.viewModelInstance;
        if (vmi) {
          const isWalking = vmi.boolean("isWalking");
          if (isWalking) isWalking.value = scrolling;
        }
      } catch {
        // View Model not present yet — ignore
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [rive]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        width: 180,
        height: 180,
        zIndex: 9999,
        pointerEvents: "auto",
        border: "1px dashed #ccc",
        borderRadius: 12,
        background: "rgba(255,255,255,0.6)",
      }}
    >
      <RiveComponent style={{ width: "100%", height: "100%" }} />
      <div
        style={{
          position: "absolute",
          top: -28,
          left: 0,
          right: 0,
          fontSize: 10,
          background: "#111",
          color: "#fff",
          padding: "2px 6px",
          borderRadius: 4,
          whiteSpace: "nowrap",
          overflow: "hidden",
        }}
      >
        {debug}
      </div>
    </div>
  );
}
