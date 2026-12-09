import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/mascot-test")({
  component: function MascotTest() {
    return (
      <div className="min-h-screen p-8 bg-[#f6f1e8] text-[#3a312a]">
        <h1 className="text-3xl font-bold mb-4">Netti Mascot</h1>
        <p className="mb-8">Scroll the page. Netti walks in the bottom-right corner.</p>
        <div style={{ height: "150vh" }} />

        <div
          style={{
            position: "fixed",
            bottom: "1.2rem",
            right: "1.2rem",
            width: "min(280px, 38vw)",
            zIndex: 50,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: "85%",
              right: "0",
              background: "white",
              padding: "10px 14px",
              borderRadius: "16px 16px 4px 16px",
              boxShadow: "0 4px 12px rgba(0,0,0,.1)",
              fontSize: "14px",
              maxWidth: "180px",
            }}
          >
            Hi, I'm Netti!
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
              filter: "drop-shadow(0 6px 14px rgba(80,58,40,.25))",
              borderRadius: "12px",
            }}
          />
        </div>
      </div>
    );
  },
});
