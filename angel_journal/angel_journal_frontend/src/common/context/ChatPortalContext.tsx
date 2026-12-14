// ChatPortalContext.tsx
import { createContext, useContext } from 'react';

export const ChatPortalContext = createContext<HTMLElement | null>(null);

export const useChatPortal = () => useContext(ChatPortalContext);
