import { useEffect, useRef } from "react";
import rivePkg from "@rive-app/react-canvas";
const { useRive, useStateMachineInput, Layout, Fit, Alignment } = rivePkg;

/**
 * NettiMascot
 * Expects a .riv file with state machine "NettiSM" and inputs:
 * - lookX (Number, -1 to 1)
 * - lookY (Number, -1 to 1)
 * - isHover (Boolean)
 * - click (Trigger)
 * - isTalking (Boolean)
 * - celebrate (Trigger)
 * - reducedMotion (Boolean)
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
    stateMachines: "NettiSM",
    autoplay: true,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center,
    }),
  });

  const lookX = useStateMachineInput(rive, "NettiSM", "lookX");
  const lookY = useStateMachineInput(rive, "NettiSM", "lookY");
  const isHover = useStateMachineInput(rive, "NettiSM", "isHover");
  const click = useStateMachineInput(rive, "NettiSM", "click");
  const reducedMotion = useStateMachineInput(rive, "NettiSM", "reducedMotion");

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (reducedMotion) reducedMotion.value = media.matches;
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [reducedMotion]);

  useEffect(() => {
    if (!lookX || !lookY || !containerRef.current) return;

    const onMove = (e: MouseEvent) => {
      const rect = containerRef.current!.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width / 2)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height / 2)));
      lookX.value = nx;
      lookY.value = ny;
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [lookX, lookY]);

  return (
    <div
      ref={containerRef}
      className={`netti-mascot ${className}`}
      onMouseEnter={() => isHover && (isHover.value = true)}
      onMouseLeave={() => isHover && (isHover.value = false)}
      onClick={() => click && click.fire()}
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
