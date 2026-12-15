import { useEffect, useRef } from "react";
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

  const { RiveComponent, rive } = useRive({
    src,
    stateMachines: "NettiController",
    autoplay: true,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center,
    }),
    onLoad: () => {
      console.log("[Netti] Rive loaded", { src });
    },
    onLoadError: (err: unknown) => {
      console.error("[Netti] Rive load error", err);
    },
  });

  useEffect(() => {
    if (!rive) {
      console.log("[Netti] rive instance not ready yet");
      return;
    }
    console.log("[Netti] state machine names:", rive.stateMachineNames);
    console.log("[Netti] animation names:", rive.animationNames);
    const inputs = rive.stateMachineInputs("NettiController");
    console.log("[Netti] inputs:", inputs?.map((i) => ({ name: i.name, type: i.type })));
  }, [rive]);

  const isWalking = useStateMachineInput(rive, "NettiController", "isWalking");
  const hello = useStateMachineInput(rive, "NettiController", "hello");

  useEffect(() => {
    console.log("[Netti] isWalking input:", isWalking);
    console.log("[Netti] hello input:", hello);
  }, [isWalking, hello]);

  useEffect(() => {
    let timer: number;
    const onScroll = () => {
      if (isWalking) {
        isWalking.value = true;
        console.log("[Netti] isWalking = true");
      }
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (isWalking) isWalking.value = false;
      }, 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isWalking]);

  return (
    <div
      ref={containerRef}
      className={`netti-mascot ${className}`}
      onClick={() => {
        console.log("[Netti] click → fire hello");
        if (hello) hello.fire();
      }}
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
        background: "rgba(255,255,255,0.3)",
      }}
    >
      <RiveComponent />
    </div>
  );
}
