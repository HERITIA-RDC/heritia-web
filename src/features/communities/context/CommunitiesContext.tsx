/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useAuth, type AuthUser } from "@/shared/auth";
import { communitiesService } from "../services/communities.service";
import type {
  CommunitiesSnapshot,
  ContributionStatus,
  Discussion,
  DiscussionContextLink,
} from "../types/communities.types";

interface CommunitiesValue {
  data: CommunitiesSnapshot;
  status: "loading" | "ready" | "empty" | "error";
  errorMessage?: string;
  reload: () => void;
  createDiscussion: (input: {
    title: string;
    body: string;
    context?: DiscussionContextLink;
  }) => Discussion;
  reply: (discussionId: string, body: string) => void;
  deleteDiscussion: (id: string) => void;
  createContribution: (input: {
    title: string;
    body: string;
    status: ContributionStatus;
  }) => void;
  deleteContribution: (id: string) => void;
}
const Context = createContext<CommunitiesValue | null>(null);
const member = (user: AuthUser) => ({
  id: user.id,
  name: user.name,
  role: user.role,
  avatar: user.avatar,
});

export function CommunitiesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  return (
    <Store key={user?.id ?? "visitor"} user={user}>
      {children}
    </Store>
  );
}

function Store({
  children,
  user,
}: {
  children: ReactNode;
  user: AuthUser | null;
}) {
  const [data, setData] = useState<CommunitiesSnapshot>({
    communities: [],
    discussions: [],
    contributions: [],
  });
  const [status, setStatus] = useState<"loading" | "ready" | "empty" | "error">(
    "loading",
  );
  const [errorMessage, setErrorMessage] = useState<string>();
  const [requestKey, setRequestKey] = useState(0);
  const reload = useCallback(() => {
    setStatus("loading");
    setRequestKey((value) => value + 1);
  }, []);

  useEffect(() => {
    let active = true;
    communitiesService.snapshot(user?.id).then(
      (snapshot) => {
        if (!active) return;
        setData(snapshot);
        setStatus(
          snapshot.communities.length ||
            snapshot.discussions.length ||
            snapshot.contributions.length
            ? "ready"
            : "empty",
        );
        setErrorMessage(undefined);
      },
      () => {
        if (!active) return;
        setStatus("error");
        setErrorMessage(
          "L’espace communautaire est momentanément indisponible.",
        );
      },
    );
    return () => {
      active = false;
    };
  }, [requestKey, user?.id]);
  function update(next: CommunitiesSnapshot) {
    if (!user) throw new Error("Connectez-vous pour participer.");
    communitiesService.save(user.id, next);
    setData(next);
    setStatus(
      next.communities.length ||
        next.discussions.length ||
        next.contributions.length
        ? "ready"
        : "empty",
    );
  }
  function createDiscussion(input: {
    title: string;
    body: string;
    context?: DiscussionContextLink;
  }) {
    if (!user) throw new Error("Connectez-vous pour publier.");
    const discussion: Discussion = {
      id: crypto.randomUUID(),
      ...input,
      author: member(user),
      createdAt: new Date().toISOString(),
      moderationState: "under-review",
      replies: [],
    };
    update({ ...data, discussions: [discussion, ...data.discussions] });
    return discussion;
  }
  function reply(discussionId: string, body: string) {
    if (!user) throw new Error("Connectez-vous pour répondre.");
    update({
      ...data,
      discussions: data.discussions.map((item) =>
        item.id === discussionId
          ? {
              ...item,
              replies: [
                ...item.replies,
                {
                  id: crypto.randomUUID(),
                  body,
                  author: member(user),
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : item,
      ),
    });
  }
  function createContribution(input: {
    title: string;
    body: string;
    status: ContributionStatus;
  }) {
    if (!user) throw new Error("Connectez-vous pour contribuer.");
    update({
      ...data,
      contributions: [
        {
          id: crypto.randomUUID(),
          ...input,
          author: member(user),
          createdAt: new Date().toISOString(),
        },
        ...data.contributions,
      ],
    });
  }
  return (
    <Context.Provider
      value={{
        data,
        status,
        errorMessage,
        reload,
        createDiscussion,
        reply,
        deleteDiscussion: (id) =>
          update({
            ...data,
            discussions: data.discussions.filter((item) => item.id !== id),
          }),
        createContribution,
        deleteContribution: (id) =>
          update({
            ...data,
            contributions: data.contributions.filter((item) => item.id !== id),
          }),
      }}
    >
      {children}
    </Context.Provider>
  );
}

export function useCommunities() {
  const value = useContext(Context);
  if (!value) throw new Error("CommunitiesProvider est requis.");
  return value;
}
