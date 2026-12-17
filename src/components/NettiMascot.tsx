"use client";

import { useEffect, useRef, useState } from "react";
import { useMascotChat } from "@/components/mascot-chat";

type Pose = "idle" | "walk" | "happy" | "curious";

const WELCOME = "Hi, I'm Netti! Welcome 🐶";

// Which message Netti shows for each section on the home page.
const sectionMessages: Record<string, string> = {
  top: WELCOME,
  about: "Learn about our gentle approach",
  approach: "Learn about our gentle approach",
  services: "See our services",
  rescue: "See our services",
  expect: "See our services",
  ethics: "See our services",
  pricing: "Ready to book? Scroll down!",
  stories: "Ready to book? Scroll down!",
  faq: "Ready to book? Scroll down!",
  book: "Ready to book? Scroll down!",
};

// Draw order matters: tail and legs sit behind the body, the head in front.
const parts = ["tail", "leg-bf", "leg-bn", "leg-fn", "leg-ff", "body"];

const css = `
.netti{position:fixed;bottom:12px;right:12px;z-index:30;display:flex;flex-direction:column;align-items:center;width:clamp(96px,14vw,160px);pointer-events:none;transition:right 1.2s ease-in-out}
.netti-bubble{pointer-events:auto;background:#fff;color:#5a3e2b;border:2px solid #e8d5c4;border-radius:16px;padding:8px 12px;font-size:13px;font-weight:600;text-align:center;width:max-content;max-width:min(200px,60vw);box-shadow:0 4px 12px rgba(0,0,0,.08)}
.netti-close{position:absolute;bottom:0;right:-4px;width:24px;height:24px;border-radius:50%;border:1px solid #e8d5c4;background:#fff;color:#5a3e2b;cursor:pointer;pointer-events:auto;z-index:1}
.netti-dog{pointer-events:auto;width:100%;padding:0;border:0;background:none;cursor:pointer}
.netti-rig,.netti-head{display:block;position:relative;aspect-ratio:1}
.netti-rig{transition:transform .25s}
.netti-rig img{position:absolute;inset:0;width:100%;height:100%}
.netti-rig .netti-head{position:absolute;inset:0;transform-origin:63% 42%;transition:rotate .35s}
.netti-rig i{position:absolute;top:24.7%;width:5.4%;height:5.4%;margin:-2.7% 0 0 -2.7%;border-radius:50%;background:#f6dfba;border-bottom:2px solid #4a2c1c;opacity:0;animation:netti-blink 4s infinite}
.netti-rig .tail{transform-origin:28.4% 37.3%;animation:netti-wag .9s ease-in-out infinite alternate}
.netti-rig .leg-bn{transform-origin:26% 65%}
.netti-rig .leg-bf{transform-origin:41% 65%}
.netti-rig .leg-fn{transform-origin:52% 65%}
.netti-rig .leg-ff{transform-origin:68% 65%}
.netti-walk .leg-bn,.netti-walk .leg-ff{animation:netti-step .5s ease-in-out infinite alternate}
.netti-walk .leg-bf,.netti-walk .leg-fn{animation:netti-step .5s ease-in-out infinite alternate-reverse}
.netti-walk .netti-rig{animation:netti-bob .25s ease-in-out infinite alternate}
.netti-happy .netti-rig{animation:netti-jump .5s ease-out 3}
.netti-happy .tail,.netti-curious .tail{animation-duration:.2s}
.netti-curious .netti-head{rotate:6deg}
@keyframes netti-blink{0%,93%,97%,100%{opacity:0}94%,96%{opacity:1}}
@keyframes netti-wag{from{rotate:-4deg}to{rotate:8deg}}
@keyframes netti-step{from{rotate:-10deg}to{rotate:10deg}}
@keyframes netti-bob{to{translate:0 -3px}}
@keyframes netti-jump{50%{translate:0 -22px}}
@media (prefers-reduced-motion:reduce){.netti,.netti *{animation:none!important;transition:none!important}}
`;

export function NettiMascot() {
  const chat = useMascotChat();
  const [pose, setPose] = useState<Pose>("idle");
  const [message, setMessage] = useState(WELCOME);
  const [showBubble, setShowBubble] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const [onLeft, setOnLeft] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false);
  const sectionMessage = useRef(WELCOME);
  const locked = useRef(false);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  // Restarting a timer cancels the earlier one with the same name.
  const later = (name: string, ms: number, fn: () => void) => {
    clearTimeout(timers.current[name]);
    timers.current[name] = setTimeout(fn, ms);
  };

  const say = (text: string) => {
    setMessage(text);
    setShowBubble(true);
    later("bubble", 4000, () => setShowBubble(false));
  };

  // Interaction messages take priority over section messages for 2 seconds.
  const react = (text: string) => {
    locked.current = true;
    say(text);
    later("lock", 2000, () => {
      locked.current = false;
    });
  };

  useEffect(() => {
    say(WELCOME);
    let current = "top";

    const onScroll = () => {
      setPose("walk");
      later("walk", 900, () => {
        setPose("idle");
        setFacingLeft(false);
      });

      // The current section is the last one that started above mid-screen.
      let id = "top";
      for (const key of Object.keys(sectionMessages)) {
        const el = document.getElementById(key);
        if (el && el.getBoundingClientRect().top < window.innerHeight / 2) id = key;
      }
      if (id === current) return;
      current = id;
      sectionMessage.current = sectionMessages[id];
      if (!locked.current) say(sectionMessage.current);

      // On wide screens Netti walks to the other side for each new message.
      if (window.innerWidth >= 1024) {
        const order = [...new Set(Object.values(sectionMessages))];
        const left = order.indexOf(sectionMessage.current) % 2 === 1;
        setFacingLeft(left);
        setOnLeft(left);
      }
    };

    const onResize = () => {
      if (window.innerWidth < 1024) setOnLeft(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const pending = timers.current;
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      Object.values(pending).forEach(clearTimeout);
    };
  }, []);

  if (dismissed) return null;

  const curious = () => {
    setPose("curious");
    react("Hi there! I'm Netti 🐶");
  };

  const happy = () => {
    setPose("happy");
    react("Woof! I'm Netti, your guide 🐶");
    later("walk", 1500, () => setPose("idle"));
    // Does nothing until the chatbox is switched on in mascot-chat/config.ts.
    chat.toggleChat();
  };

  return (
    <div
      className={`netti netti-${pose}`}
      style={onLeft ? { right: "calc(100% - clamp(96px, 14vw, 160px) - 24px)" } : undefined}
    >
      <style>{css}</style>
      {showBubble && (
        <div className="netti-bubble" role="status">
          {message}
        </div>
      )}
      <button
        type="button"
        className="netti-dog"
        aria-label="Netti the dog mascot"
        onPointerEnter={(e) => e.pointerType === "mouse" && curious()}
        onPointerLeave={(e) => e.pointerType === "mouse" && setPose("idle")}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && curious()}
        onClick={happy}
      >
        <span className="netti-rig" style={{ transform: facingLeft ? "scaleX(-1)" : undefined }}>
          {parts.map((part) => (
            <img key={part} className={part} src={`/mascot/${part}.webp`} alt="" />
          ))}
          <span className="netti-head">
            <img src="/mascot/head.webp" alt="" />
            <i style={{ left: "58.2%" }} />
            <i style={{ left: "71%" }} />
          </span>
        </span>
      </button>
      <button type="button" className="netti-close" aria-label="Hide Netti" onClick={() => setDismissed(true)}>
        ×
      </button>
    </div>
  );
}
