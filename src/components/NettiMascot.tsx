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

  const add = (msg: string) => setLog((prev) => [...prev.slice(-20), msg]);

  const { RiveComponent, rive } = useRive({
    src,
    artboard: "netti_ref", // exact name from your editor screenshot
    stateMachine: "NettiController", // exact name from your editor screenshot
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

  useEffect(() => {
    if (!rive) {
      add("rive instance = null");
      return;
    }

    add("artboard names: " + ((rive as any).artboardNames?.join(", ") || "none"));
    add("state machines: " + (rive.stateMachineNames?.join(", ") || "none"));
    add("animations: " + (rive.animationNames?.join(", ") || "none"));

    // List inputs for every state machine the runtime sees
    const sms = rive.stateMachineNames || [];
    for (const name of sms) {
      try {
        const inputs = rive.stateMachineInputs(name);
        add(
          name +
            " inputs: " +
            (inputs?.map((i: any) => i.name).join(", ") || "none")
        );
      } catch (e) {
        add(name + " inputs error: " + String(e));
      }
    }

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
      </div>
    </>
  );
}
