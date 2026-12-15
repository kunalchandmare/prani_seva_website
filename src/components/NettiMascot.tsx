import { useEffect, useRef, useState } from "react";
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
  const [isWalking, setIsWalking] = useState(false);

  const add = (msg: string) => setLog((prev) => [...prev.slice(-20), msg]);

  const { RiveComponent, rive } = useRive({
    src,
    artboard: "netti_ref",
    stateMachine: "State Machine 1",
    autoplay: true,
    autoBind: true,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center,
    }),
    onLoad: () => {
      add("Loaded: " + src);
      if (rive) (rive as any).resizeDrawingSurfaceToCanvas?.();
    },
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

  // Drive View Model properties (isWalking + hello)
  useEffect(() => {
    if (!rive) return;
    const vmi = (rive as any).viewModelInstance;
    if (!vmi) {
      add("No View Model instance");
      return;
    }
    try {
      const walking = vmi.boolean?.("isWalking") ?? vmi.getBoolean?.("isWalking");
      if (walking) {
        walking.value = isWalking;
        add("isWalking = " + isWalking);
      } else {
        add("isWalking property not found on View Model");
      }
    } catch (e) {
      add("View Model set error: " + String(e));
    }
  }, [rive, isWalking]);

  const fireHello = () => {
    if (!rive) return;
    const vmi = (rive as any).viewModelInstance;
    try {
      const trig = vmi?.trigger?.("hello") ?? vmi?.getTrigger?.("hello");
      if (trig?.fire) {
        trig.fire();
        add("hello fired");
      } else {
        add("hello trigger not found");
      }
    } catch (e) {
      add("hello error: " + String(e));
    }
  };

  useEffect(() => {
    if (!rive) {
      add("rive instance = null");
      return;
    }
    add("artboards: " + ((rive as any).artboardNames?.join(", ") || "none"));
    add("state machines: " + (rive.stateMachineNames?.join(", ") || "none"));
    add("animations: " + (rive.animationNames?.join(", ") || "none"));
    const vmi = (rive as any).viewModelInstance;
    add(vmi ? "View Model bound" : "No View Model instance");
  }, [rive]);

  useEffect(() => {
    const onResize = () => {
      if (rive) (rive as any).resizeDrawingSurfaceToCanvas?.();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [rive]);

  // Simple scroll-driven walking (for testing)
  useEffect(() => {
    let timeout: number;
    const onScroll = () => {
      setIsWalking(true);
      clearTimeout(timeout);
      timeout = window.setTimeout(() => setIsWalking(false), 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className={`netti-mascot ${className}`}
        onClick={fireHello}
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
          maxWidth: "420px",
          maxHeight: "50vh",
          overflow: "auto",
          fontFamily: "monospace",
          lineHeight: 1.4,
        }}
      >
        <strong>Runtime sees:</strong>
        {log.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
        <div style={{ marginTop: 8 }}>
          <button
            onClick={() => setIsWalking((v) => !v)}
            style={{ marginRight: 6, fontSize: 11 }}
          >
            Toggle Walk
          </button>
          <button onClick={fireHello} style={{ fontSize: 11 }}>
            Fire Hello
          </button>
        </div>
      </div>
    </>
  );
}
