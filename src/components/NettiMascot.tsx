"use client";

import { useEffect, useState, useRef } from "react";

const poses = {
  idle: "/mascot/anime/idle.webm",
  walk: "/mascot/anime/walk.webm",
  happy: "/mascot/anime/happy.webm",
  curious: "/mascot/anime/curious.webm",
} as const;

type Pose = keyof typeof poses;

export function NettiMascot() {
  const [pose, setPose] = useState<Pose>("idle");
  const [message, setMessage] = useState("Hi, I'm Netti! 🐶");
  const [hovered, setHovered] = useState(false);
  const interactionLock = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const setMessageSafe = (msg: string, lock = false) => {
    if (lock) interactionLock.current = true;
    setMessage(msg);
    if (lock) {
      setTimeout(() => {
        interactionLock.current = false;
      }, 2000);
    }
  };

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      setPose("walk");
      clearTimeout(timeout);
      timeout = setTimeout(() => setPose(hovered ? "happy" : "idle"), 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timeout);
    };
  }, [hovered]);

  useEffect(() => {
    const onScroll = () => {
      if (interactionLock.current) return;
      const y = window.scrollY;
      if (y < 400) setMessage("Hi, I'm Netti! Welcome 🐶");
      else if (y < 1200) setMessage("Learn about our gentle approach");
      else if (y < 2000) setMessage("See our services");
      else setMessage("Ready to book? Scroll down!");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [pose]);

  const handleClick = () => {
    setPose("happy");
    setMessageSafe("Woof! I'm Netti, your guide 🐶", true);
    setTimeout(() => setPose(hovered ? "curious" : "idle"), 1500);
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
        key={message}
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
          maxWidth: 220,
          textAlign: "right",
          pointerEvents: "auto",
          whiteSpace: "nowrap",
        }}
      >
        {message}
      </div>

      <video
        key={pose}
        ref={videoRef}
        src={poses[pose]}
        autoPlay
        loop
        muted
        playsInline
        controls={false}
        style={{
          width: 150,
          height: 150,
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
          setMessageSafe("Hi there! I'm Netti 🐶", true);
        }}
        onMouseLeave={() => {
          setHovered(false);
          setPose("idle");
        }}
        onClick={handleClick}
      />
    </div>
  );
}
