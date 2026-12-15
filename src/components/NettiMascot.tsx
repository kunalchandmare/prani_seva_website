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

  const add = (msg: string) => setLog((prev) => [...prev.slice(-25), msg]);

  const { RiveComponent, rive } = useRive({
    src,
    stateMachine: "State Machine 1",
    autoplay: true,
    autoBind: true,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center,
    }),
    onLoad: () => {
      add("Loaded: " + src);
      // Force a resize after load so the canvas matches the container
      setTimeout(() => {
        if (rive) (rive as any).resizeDrawingSurfaceToCanvas?.();
      }, 50);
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

  useEffect(() => {
    if (!rive) {
      add("rive instance = null");
      return;
    }

    add("state machines: " + (rive.stateMachineNames?.join(" | ") || "none"));
    add("animations: " + (rive.animationNames?.join(" | ") || "none"));

    const vmi = (rive as any).viewModelInstance;
    add(vmi ? "View Model bound" : "No View Model instance");

    if (vmi) {
      // Probe the properties we expect
      try {
        const b = vmi.boolean?.("isWalking");
        add("isWalking prop: " + (b ? "found" : "missing"));
      } catch (e) {
        add("isWalking probe: " + String(e));
      }
      try {
        const t = vmi.trigger?.("hello");
        add("hello prop: " + (t ? "found" : "missing"));
      } catch (e) {
        add("hello probe: " + String(e));
      }
    }

    // Resize once the instance exists
    setTimeout(() => {
      (rive as any).resizeDrawingSurfaceToCanvas?.();
    }, 100);
  }, [rive]);

  useEffect(() => {
    if (!rive) return;
    const vmi = (rive as any).viewModelInstance;
    if (!vmi) return;
    try {
      const walking = vmi.boolean?.("isWalking");
      if (walking) {
        walking.value = isWalking;
        add("isWalking = " + isWalking);
      }
    } catch (e) {
      add("isWalking set error: " + String(e));
    }
  }, [rive, isWalking]);

  const fireHello = () => {
    if (!rive) return;
    const vmi = (rive as any).viewModelInstance;
    try {
      const trig = vmi?.trigger?.("hello");
      if (trig && typeof trig.trigger === "function") {
        trig.trigger();
        add("hello.trigger() called");
      } else if (trig && typeof trig.fire === "function") {
        trig.fire();
        add("hello.fire() called");
      } else {
        add("hello trigger not found or no trigger method");
      }
    } catch (e) {
      add("hello error: " + String(e));
    }
  };

  useEffect(() => {
    const onResize = () => {
      if (rive) (rive as any).resizeDrawingSurfaceToCanvas?.();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [rive]);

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
          width: "min(320px, 40vw)",
          height: "min(320px, 40vw)",
          zIndex: 50,
          pointerEvents: "auto",
          cursor: "pointer",
          border: "2px dashed #aaa",
          background: "rgba(255,255,255,0.6)",
          overflow: "hidden",
        }}
      >
        <RiveComponent style={{ width: "100%", height: "100%" }} />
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
