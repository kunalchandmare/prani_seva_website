"use client";

import { useEffect, useState } from "react";

const poses = {
  idle: "/mascot/anime/idle.png",
  walk: "/mascot/anime/walk.png",
  stand: "/mascot/anime/stand.png",
  curious: "/mascot/anime/curious.png",
  happy: "/mascot/anime/stand.png",
} as const;

type Pose = keyof typeof poses;

export function NettiMascot() {
  const [pose, setPose] = useState<Pose>("idle");
  const [message, setMessage] = useState("Hi, I'm Netti! 🐶");
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      setPose("walk");
      clearTimeout(timeout);
      timeout = setTimeout(() => setPose(hovered ? "happy" : "idle"), 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timeout);
    };
  }, [hovered]);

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

  const handleClick = () => {
    setPose("happy");
    setMessage("Woof! I'm Netti, your guide 🐶");
    setTimeout(() => setPose(hovered ? "curious" : "idle"), 1200);
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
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
          marginBottom: 6,
          fontSize: 13,
          fontWeight: 600,
          color: "#5a3e2b",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          maxWidth: 200,
          textAlign: "right",
          pointerEvents: "auto",
        }}
      >
        {message}
      </div>

      <img
        src={poses[pose]}
        alt="Netti the mascot"
        style={{
          width: 140,
          height: 140,
          objectFit: "contain",
          pointerEvents: "auto",
          cursor: "pointer",
          filter: hovered ? "brightness(1.08)" : "none",
          transition: "transform 0.2s ease, filter 0.2s ease",
          transform: hovered ? "scale(1.08)" : "scale(1)",
          background: "transparent",
        }}
        onMouseEnter={() => {
          setHovered(true);
          setPose("curious");
          setMessage("Hi there! I'm Netti 🐶");
        }}
        onMouseLeave={() => {
          setHovered(false);
          setPose("idle");
        }}
        onClick={handleClick}
        title="Netti"
      />
    </div>
  );
}
