/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { playerApi } from "@/shared/auth/player-api";
import { useAuth } from "@/shared/auth";
import type {
  PlayerConversation,
  PlayerNotification,
  SendPlayerMessageInput,
} from "@/shared/player/player-communications.types";

type CommunicationStatus = "idle" | "loading" | "ready" | "error";

interface PlayerCommunicationsState {
  notifications: readonly PlayerNotification[];
  conversations: readonly PlayerConversation[];
  unreadNotificationCount: number;
  unreadMessageCount: number;
  status: CommunicationStatus;
  error: string | null;
  refresh: () => Promise<void>;
  markNotificationRead: (id: string, read?: boolean) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  markConversationRead: (threadId: string) => Promise<void>;
  sendMessage: (input: SendPlayerMessageInput) => Promise<void>;
  notificationSoundEnabled: boolean;
  setNotificationSoundEnabled: (enabled: boolean) => void;
}

const PlayerCommunicationsContext = createContext<
  PlayerCommunicationsState | undefined
>(undefined);

const soundPreferenceKey = "heritia.player.notification-sound.v1";

export function PlayerCommunicationsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { isAuthenticated, user } = useAuth();
  const [notifications, setNotifications] = useState<
    readonly PlayerNotification[]
  >([]);
  const [conversations, setConversations] = useState<
    readonly PlayerConversation[]
  >([]);
  const [status, setStatus] = useState<CommunicationStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [notificationSoundEnabled, setNotificationSoundEnabledState] = useState(
    () => localStorage.getItem(soundPreferenceKey) !== "disabled",
  );
  const previousUnreadCount = useRef<number | null>(null);

  const refresh = useCallback(async () => {
    if (!isAuthenticated) return;

    setStatus((current) => current === "ready" ? current : "loading");
    setError(null);

    const [notificationResult, conversationResult] = await Promise.allSettled([
      playerApi.listNotifications(),
      playerApi.listConversations(),
    ]);

    if (notificationResult.status === "fulfilled") {
      setNotifications(notificationResult.value.items);
    }

    if (conversationResult.status === "fulfilled") {
      setConversations(conversationResult.value.items);
    }

    const rejected = [notificationResult, conversationResult].find(
      (result) => result.status === "rejected",
    );

    if (rejected?.status === "rejected") {
      setStatus("error");
      setError(
        rejected.reason instanceof Error
          ? rejected.reason.message
          : "La communication avec HERITIA est indisponible.",
      );
      return;
    }

    setStatus("ready");
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) {
      const reset = window.setTimeout(() => {
        setNotifications([]);
        setConversations([]);
        setStatus("idle");
        setError(null);
      }, 0);
      return () => window.clearTimeout(reset);
    }

    const initialRefresh = window.setTimeout(() => void refresh(), 0);
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void refresh();
      }
    }, 15_000);
    const onFocus = () => void refresh();
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.clearTimeout(initialRefresh);
      window.clearInterval(interval);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [isAuthenticated, refresh]);

  const unreadNotificationCount = notifications.filter(
    (notification) => !notification.read,
  ).length;

  useEffect(() => {
    if (
      notificationSoundEnabled
      && previousUnreadCount.current !== null
      && unreadNotificationCount > previousUnreadCount.current
    ) {
      playNotificationTone();
    }

    previousUnreadCount.current = unreadNotificationCount;
  }, [notificationSoundEnabled, unreadNotificationCount]);

  const setNotificationSoundEnabled = useCallback((enabled: boolean) => {
    setNotificationSoundEnabledState(enabled);
    localStorage.setItem(soundPreferenceKey, enabled ? "enabled" : "disabled");
  }, []);

  const markNotificationRead = useCallback(
    async (id: string, read = true) => {
      const updated = await playerApi.markNotificationRead(id, read);
      setNotifications((current) => current.map((notification) =>
        notification.id === id ? updated : notification,
      ));
    },
    [],
  );

  const markAllNotificationsRead = useCallback(async () => {
    await playerApi.markAllNotificationsRead();
    setNotifications((current) => current.map((notification) => ({
      ...notification,
      read: true,
    })));
  }, []);

  const markConversationRead = useCallback(
    async (threadId: string) => {
      const conversation = conversations.find(
        (item) => item.threadId === threadId,
      );
      if (!conversation || !user) return;

      const unreadMessages = conversation.messages.filter(
        (message) => !message.readAt && message.sender.id !== user.id,
      );
      await Promise.all(
        unreadMessages.map((message) => playerApi.markMessageRead(message.id)),
      );
      await refresh();
    },
    [conversations, refresh, user],
  );

  const sendMessage = useCallback(
    async (input: SendPlayerMessageInput) => {
      await playerApi.sendMessage(input);
      await refresh();
    },
    [refresh],
  );

  const value = useMemo<PlayerCommunicationsState>(() => ({
    notifications,
    conversations,
    unreadNotificationCount,
    unreadMessageCount: conversations.reduce(
      (sum, conversation) => sum + conversation.unreadCount,
      0,
    ),
    status,
    error,
    refresh,
    markNotificationRead,
    markAllNotificationsRead,
    markConversationRead,
    sendMessage,
    notificationSoundEnabled,
    setNotificationSoundEnabled,
  }), [
    conversations,
    error,
    markAllNotificationsRead,
    markConversationRead,
    markNotificationRead,
    notifications,
    notificationSoundEnabled,
    refresh,
    setNotificationSoundEnabled,
    sendMessage,
    status,
    unreadNotificationCount,
  ]);

  return (
    <PlayerCommunicationsContext.Provider value={value}>
      {children}
    </PlayerCommunicationsContext.Provider>
  );
}

function playNotificationTone() {
  try {
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(740, context.currentTime);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.22);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.24);
    oscillator.addEventListener("ended", () => void context.close());
  } catch {
    // Le navigateur peut bloquer le son avant une interaction utilisateur.
  }
}

export function usePlayerCommunications(): PlayerCommunicationsState {
  const context = useContext(PlayerCommunicationsContext);

  if (!context) {
    throw new Error(
      "usePlayerCommunications doit être utilisé dans PlayerCommunicationsProvider.",
    );
  }

  return context;
}
