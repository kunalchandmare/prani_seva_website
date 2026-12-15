import { useEffect, useRef } from "react";
import rivePkg from "@rive-app/react-canvas";
const { useRive, useStateMachineInput, Layout, Fit, Alignment } = rivePkg;

/**
 * NettiMascot
 * Matches the user's Rive file:
 * - State machine: NettiController
 * - Inputs: isWalking (Boolean), hello (Trigger)
 */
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
  });

  const isWalking = useStateMachineInput(rive, "NettiController", "isWalking");
  const hello = useStateMachineInput(rive, "NettiController", "hello");

  // Walk while scrolling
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
      }}
    >
      <RiveComponent />
    </div>
  );
}
