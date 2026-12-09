import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/mascot-test")({
  component: function MascotTest() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [hover, setHover] = useState(false);
    const [scrolling, setScrolling] = useState(false);

    useEffect(() => {
      const onMove = (e: MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 200));
        const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 200));
        setOffset({ x: nx * 12, y: ny * 8 });
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    }, []);

    useEffect(() => {
      let timer: number;
      const onScroll = () => {
        setScrolling(true);
        clearTimeout(timer);
        timer = window.setTimeout(() => setScrolling(false), 200);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
      <div className="min-h-screen p-8 bg-[#f6f1e8] text-[#3a312a]">
        <h1 className="text-3xl font-bold mb-4">Netti Mascot</h1>
        <p className="mb-8">Move the mouse · scroll · hover. She reacts.</p>
        <div style={{ height: "150vh" }} />

        <div
          ref={containerRef}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            position: "fixed",
            bottom: "1.2rem",
            right: "1.2rem",
            width: "min(280px, 38vw)",
            zIndex: 50,
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${hover ? 1.05 : 1})`,
            transition: "transform 0.15s ease-out",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: "88%",
              right: "0",
              background: "white",
              padding: "10px 14px",
              borderRadius: "16px 16px 4px 16px",
              boxShadow: "0 4px 12px rgba(0,0,0,.1)",
              fontSize: "14px",
              maxWidth: "190px",
              opacity: hover || scrolling ? 1 : 0.9,
            }}
          >
            {scrolling ? "Walking with you…" : hover ? "Hi, I'm Netti!" : "Hi, I'm Netti!"}
          </div>
          <video
            src="/mascot/assets/netti-walk-matched.mp4"
            muted
            loop
            playsInline
            autoPlay
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              filter: "drop-shadow(0 8px 16px rgba(80,58,40,.3))",
              borderRadius: "16px",
              animation: scrolling ? "walk 0.4s ease-in-out infinite" : "bob 1.2s ease-in-out infinite",
            }}
          />
        </div>

        <style>{`
          @keyframes bob {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          @keyframes walk {
            0%, 100% { transform: translate(0, 0); }
            25% { transform: translate(-3px, -4px); }
            50% { transform: translate(-6px, 0); }
            75% { transform: translate(-3px, -3px); }
          }
        `}</style>
      </div>
    );
  },
});
