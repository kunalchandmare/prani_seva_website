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
    autoplay: true,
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

    add("--- Artboards ---");
    try {
      const artboards = (rive as any).artboardNames || [];
      add(artboards.length ? artboards.join(", ") : "(none listed)");
    } catch {
      add("could not list artboards");
    }

    add("--- State Machines ---");
    add(rive.stateMachineNames?.join(", ") || "none");

    add("--- Animations ---");
    add(rive.animationNames?.join(", ") || "none");

    // Try common state machine names and list their inputs
    const smNames = rive.stateMachineNames || [];
    for (const name of smNames) {
      try {
        const inputs = rive.stateMachineInputs(name);
        add(
          name +
            " inputs: " +
            (inputs?.map((i: any) => i.name).join(", ") || "none")
        );
      } catch {
        add(name + " inputs: error");
      }
    }

    // View Model
    const vmi = (rive as any).viewModelInstance;
    if (vmi) {
      add("--- View Model ---");
      try {
        const props = vmi.properties?.() || [];
        if (props.length) {
          props.forEach((p: any) => add(p.name + " (" + p.type + ")"));
        } else {
          add("View Model bound but no properties listed");
        }
      } catch {
        add("View Model exists, could not list properties");
      }
    } else {
      add("No View Model instance");
    }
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
        <strong>Rive file contents</strong>
        {log.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </>
  );
}
