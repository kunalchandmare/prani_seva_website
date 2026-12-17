/**
 * Placeholder chatbox. It is only rendered when MASCOT_CHAT_ENABLED is true
 * and the visitor has opened it, so it stays out of the site for now.
 * Replace the body with the real chat when it is ready.
 */
export function MascotChatPanel({ onClose }: { onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-label="Chat with Netti"
      style={{
        position: "fixed",
        right: 12,
        bottom: 200,
        zIndex: 31,
        width: "min(320px, calc(100vw - 24px))",
        background: "#fff",
        color: "#5a3e2b",
        border: "2px solid #e8d5c4",
        borderRadius: 16,
        padding: 16,
        boxShadow: "0 8px 24px rgba(0,0,0,.12)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 600 }}>
        Chat with Netti
        <button type="button" aria-label="Close chat" onClick={onClose}>
          ×
        </button>
      </div>
      <p style={{ marginTop: 8, fontSize: 14 }}>Chat is coming soon.</p>
    </div>
  );
}
