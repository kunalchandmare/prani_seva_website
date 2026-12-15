import { useEffect, useRef, useState } from "react";
// Vite requires default import for this CommonJS package
import rivePkg from "@rive-app/react-canvas";
const { useRive, Layout, Fit, Alignment } = rivePkg as any;

export function NettiMascot({
  src = "/mascot/netti.riv",
  className = "",
}: {
  src?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [log, setLog] = useState<string[]>(["Waiting for Rive…"]);

  const add = (msg: string) => setLog((prev) => [...prev.slice(-10), msg]);

  const { RiveComponent, rive } = useRive({
    src,
    artboard: "netti_ref",
    stateMachine: "NettiController",
    autoplay: true,
    autoBind: true,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center,
    }),
    onLoad: () => add("Loaded: " + src),
    onLoadError: (err: unknown) => {
      const msg =
        err instanceof Error
          ? err.message
          : typeof err === "object" && err !== null
            ? JSON.stringify(err)
            : String(err);
      add("Load error: " + msg);
    },
  });

  useEffect(() => {
    if (!rive) {
      add("rive instance = null");
      return;
    }
    add("artboard: netti_ref");
    add("state machine: NettiController");
    const vmi = (rive as any).viewModelInstance;
    if (vmi) {
      add("View Model bound");
      try {
        const isWalking =
          vmi.boolean?.("isWalking") || vmi.booleanProperty?.("isWalking");
        add("isWalking property: " + (isWalking ? "found" : "not found"));
      } catch {
        add("View Model access error");
      }
    } else {
      add("No View Model instance");
    }
  }, [rive]);

  useEffect(() => {
    if (!rive) return;
    let timer: number;
    const onScroll = () => {
      const vmi = (rive as any).viewModelInstance;
      if (vmi) {
        const prop =
          vmi.boolean?.("isWalking") || vmi.booleanProperty?.("isWalking");
        if (prop) prop.value = true;
      }
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        const vmi2 = (rive as any).viewModelInstance;
        if (vmi2) {
          const prop =
            vmi2.boolean?.("isWalking") || vmi2.booleanProperty?.("isWalking");
          if (prop) prop.value = false;
        }
      }, 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [rive]);

  return (
    <>
      <div
        ref={containerRef}
        className={`netti-mascot ${className}`}
        style={{
          position: "fixed",
          bottom: "1.2rem",
          right: "1.2rem",
          width: "min(280px, 38vw)",
          height: "min(280px, 38vw)",
          zIndex: 50,
          pointerEvents: "auto",
          cursor: "pointer",
          border: "2px dashed #aaa",
          background: "rgba(255,255,255,0.4)",
        }}
      >
        <RiveComponent />
      </div>

      <div
        style={{
          position: "fixed",
          bottom: "1.2rem",
          left: "1.2rem",
          zIndex: 50,
          background: "#222",
          color: "#eee",
          padding: "12px 16px",
          borderRadius: "8px",
          fontSize: "12px",
          maxWidth: "380px",
          fontFamily: "monospace",
          lineHeight: 1.4,
        }}
      >
        <strong>Rive debug</strong>
        {log.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </>
  );
}
