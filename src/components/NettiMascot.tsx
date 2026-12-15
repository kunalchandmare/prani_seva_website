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
  const [fitMode, setFitMode] = useState<"Contain" | "Cover" | "Fill">("Contain");

  const add = (msg: string) => setLog((prev) => [...prev.slice(-30), msg]);

  const { RiveComponent, rive } = useRive({
    src,
    stateMachine: "State Machine 1",
    autoplay: true,
    autoBind: true,
    layout: new Layout({
      fit: Fit[fitMode],
      alignment: Alignment.Center,
    }),
    onLoad: () => {
      add("Loaded: " + src);
      setTimeout(() => {
        if (rive) (rive as any).resizeDrawingSurfaceToCanvas?.();
        logCanvas();
      }, 80);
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

  const logCanvas = () => {
    const canvas = containerRef.current?.querySelector("canvas");
    if (canvas) {
      add(
        `canvas: ${canvas.clientWidth}x${canvas.clientHeight} (drawing ${canvas.width}x${canvas.height})`
      );
    } else {
      add("no canvas element found");
    }
  };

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
      try {
        add("isWalking prop: " + (vmi.boolean?.("isWalking") ? "found" : "missing"));
        add("hello prop: " + (vmi.trigger?.("hello") ? "found" : "missing"));
      } catch (e) {
        add("probe error: " + String(e));
      }
    }

    setTimeout(() => {
      (rive as any).resizeDrawingSurfaceToCanvas?.();
      logCanvas();
    }, 150);
  }, [rive]);

  // Re-apply layout when fit changes
  useEffect(() => {
    if (!rive) return;
    try {
      (rive as any).layout = new Layout({
        fit: Fit[fitMode],
        alignment: Alignment.Center,
      });
      (rive as any).resizeDrawingSurfaceToCanvas?.();
      add("fit set to " + fitMode);
    } catch (e) {
      add("layout error: " + String(e));
    }
  }, [rive, fitMode]);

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
      } else {
        add("hello trigger not found");
      }
    } catch (e) {
      add("hello error: " + String(e));
    }
  };

  useEffect(() => {
    const onResize = () => {
      if (rive) (rive as any).resizeDrawingSurfaceToCanvas?.();
      logCanvas();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [rive]);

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
          width: 420,
          height: 420,
          zIndex: 50,
          pointerEvents: "auto",
          cursor: "pointer",
          border: "3px solid red",
          background: "#222",
          overflow: "hidden",
        }}
      >
        <RiveComponent style={{ width: "100%", height: "100%", display: "block" }} />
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
          <button onClick={fireHello} style={{ marginRight: 6, fontSize: 11 }}>
            Fire Hello
          </button>
          <button
            onClick={() =>
              setFitMode((f) =>
                f === "Contain" ? "Cover" : f === "Cover" ? "Fill" : "Contain"
              )
            }
            style={{ fontSize: 11 }}
          >
            Fit: {fitMode}
          </button>
        </div>
      </div>
    </>
  );
}
