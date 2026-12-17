import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { MASCOT_CHAT_ENABLED } from "./config";
import { MascotChatPanel } from "./MascotChatPanel";

/**
 * The contract between any mascot and the chatbox.
 *
 * A mascot only ever calls these methods. It never imports the chat panel,
 * so the mascot can be redrawn, renamed or replaced without touching chat,
 * and the chat can change without touching the mascot.
 */
export type MascotChat = {
  /** False while the chat feature is switched off. */
  enabled: boolean;
  isOpen: boolean;
  openChat: () => void;
  closeChat: () => void;
  toggleChat: () => void;
};

// Used when no provider is mounted: the mascot still works, chat does nothing.
const dormant: MascotChat = {
  enabled: false,
  isOpen: false,
  openChat: () => {},
  closeChat: () => {},
  toggleChat: () => {},
};

const MascotChatContext = createContext<MascotChat>(dormant);

export function useMascotChat(): MascotChat {
  return useContext(MascotChatContext);
}

export function MascotChatProvider({
  children,
  enabled = MASCOT_CHAT_ENABLED,
}: {
  children: ReactNode;
  enabled?: boolean;
}) {
  const [isOpen, setOpen] = useState(false);
  const openChat = useCallback(() => enabled && setOpen(true), [enabled]);
  const closeChat = useCallback(() => setOpen(false), []);
  const toggleChat = useCallback(() => enabled && setOpen((o) => !o), [enabled]);

  const value = useMemo<MascotChat>(
    () => (enabled ? { enabled, isOpen, openChat, closeChat, toggleChat } : dormant),
    [enabled, isOpen, openChat, closeChat, toggleChat],
  );

  return (
    <MascotChatContext.Provider value={value}>
      {children}
      {enabled && isOpen && <MascotChatPanel onClose={closeChat} />}
    </MascotChatContext.Provider>
  );
}
