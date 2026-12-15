"use client";

import { useEffect, useState } from "react";

export function NettiMascot() {
  const [walking, setWalking] = useState(false);
  const [message, setMessage] = useState("Hi, I'm Netti! 🐶");

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      setWalking(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setWalking(false), 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 400) setMessage("Hi, I'm Netti! Welcome 🐶");
      else if (y < 1200) setMessage("Learn about our gentle approach");
      else if (y < 2000) setMessage("See our services");
      else setMessage("Ready to book? Scroll down!");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "#fff",
          border: "2px solid #e8d5c4",
          borderRadius: 16,
          padding: "8px 14px",
          marginBottom: 8,
          fontSize: 13,
          fontWeight: 600,
          color: "#5a3e2b",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          maxWidth: 180,
          textAlign: "right",
          pointerEvents: "auto",
        }}
      >
        {message}
      </div>

      <div
        className={walking ? "netti-walk" : "netti-idle"}
        style={{
          width: 140,
          height: 120,
          position: "relative",
          pointerEvents: "auto",
          cursor: "pointer",
        }}
        onClick={() => setMessage("Woof! I'm Netti, your guide 🐶")}
        title="Netti"
      >
        <div style={{ position: "absolute", bottom: 20, left: 20, width: 80, height: 50, background: "#f5e6d3", borderRadius: "40px 40px 30px 30px", boxShadow: "inset -8px -4px 0 #e8d0b8" }} />
        <div style={{ position: "absolute", bottom: 50, left: 70, width: 50, height: 46, background: "#f5e6d3", borderRadius: "50%", boxShadow: "inset -6px -3px 0 #e8d0b8" }}>
          <div style={{ position: "absolute", top: -8, left: -4, width: 18, height: 22, background: "#e8b08a", borderRadius: "50% 50% 40% 40%", transform: "rotate(-20deg)" }} />
          <div style={{ position: "absolute", top: -6, right: -2, width: 16, height: 20, background: "#e8b08a", borderRadius: "50% 50% 40% 40%", transform: "rotate(15deg)" }} />
          <div style={{ position: "absolute", top: 14, left: 28, width: 6, height: 6, background: "#3a2a1f", borderRadius: "50%" }} />
          <div style={{ position: "absolute", bottom: 6, left: 30, width: 16, height: 12, background: "#f0d5bc", borderRadius: "40%" }}>
            <div style={{ position: "absolute", bottom: 2, left: 6, width: 4, height: 3, background: "#3a2a1f", borderRadius: "50%" }} />
          </div>
        </div>
        <div className="leg leg1" style={{ position: "absolute", bottom: 0, left: 30, width: 10, height: 28, background: "#e8d0b8", borderRadius: 5 }} />
        <div className="leg leg2" style={{ position: "absolute", bottom: 0, left: 50, width: 10, height: 28, background: "#e8d0b8", borderRadius: 5 }} />
        <div className="leg leg3" style={{ position: "absolute", bottom: 0, left: 75, width: 10, height: 28, background: "#e8d0b8", borderRadius: 5 }} />
        <div className="leg leg4" style={{ position: "absolute", bottom: 0, left: 95, width: 10, height: 28, background: "#e8d0b8", borderRadius: 5 }} />
        <div className="tail" style={{ position: "absolute", bottom: 45, left: 10, width: 18, height: 8, background: "#e8b08a", borderRadius: 10, transformOrigin: "right center" }} />
        <div style={{ position: "absolute", bottom: 28, left: 35, width: 40, height: 22, background: "#9b7bb8", borderRadius: 12, opacity: 0.85 }} />
      </div>

      <style>{`
        .netti-walk .leg1 { animation: step 0.5s infinite alternate; }
        .netti-walk .leg2 { animation: step 0.5s infinite alternate-reverse; }
        .netti-walk .leg3 { animation: step 0.5s infinite alternate 0.1s; }
        .netti-walk .leg4 { animation: step 0.5s infinite alternate-reverse 0.1s; }
        .netti-walk .tail { animation: wag 0.3s infinite alternate; }
        .netti-idle .tail { animation: wag 1.2s infinite alternate; }
        @keyframes step { from { transform: translateY(0); } to { transform: translateY(-8px); } }
        @keyframes wag { from { transform: rotate(-15deg); } to { transform: rotate(20deg); } }
      `}</style>
    </div>
  );
}
