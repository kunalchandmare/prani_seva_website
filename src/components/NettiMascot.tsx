import { useEffect, useRef, useState } from "react";
import rivePkg from "@rive-app/react-canvas";
const { useRive, useStateMachineInput, Layout, Fit, Alignment } = rivePkg;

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
    stateMachines: "NettiController",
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
    // quick check if the file is reachable
    fetch(src, { method: "HEAD" })
      .then((res) => add("File check " + src + " → " + res.status))
      .catch((e) => add("File check failed: " + e));
  }, [src]);

  useEffect(() => {
    if (!rive) {
      add("rive instance = null");
      return;
    }
    add("state machines: " + (rive.stateMachineNames?.join(", ") || "none"));
    const inputs = rive.stateMachineInputs("NettiController");
    add(
      "inputs: " +
        (inputs?.map((i) => i.name).join(", ") || "none for NettiController")
    );
  }, [rive]);

  const isWalking = useStateMachineInput(rive, "NettiController", "isWalking");
  const hello = useStateMachineInput(rive, "NettiController", "hello");

  useEffect(() => {
    add("isWalking: " + (isWalking ? "found" : "missing"));
    add("hello: " + (hello ? "found" : "missing"));
  }, [isWalking, hello]);

  useEffect(() => {
    let timer: number;
    const onScroll = () => {
      if (isWalking) isWalking.value = true;
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (isWalking) isWalking.value = false;
      }, 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isWalking]);

  return (
    <>
      <div
        ref={containerRef}
        className={`netti-mascot ${className}`}
        onClick={() => hello && hello.fire()}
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
