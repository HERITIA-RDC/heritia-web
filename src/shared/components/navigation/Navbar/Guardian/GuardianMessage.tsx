import {
  Compass,
  User,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";

export interface GuardianMessageData {
  id: string;
  role: "guardian" | "user";
  content: string;
  timestamp?: string;
}

interface GuardianMessageProps {
  message: GuardianMessageData;
}

export function GuardianMessage({
  message,
}: GuardianMessageProps) {
  const isGuardian = message.role === "guardian";

  return (
    <div
      className={cn(
        `
        flex
        w-full
        gap-3
        `,
        isGuardian
          ? "items-start"
          : "items-start justify-end",
      )}
    >
      {isGuardian && (
        <div
          className="
            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center

            rounded-xl

            border
            border-emerald-100

            bg-emerald-50

            text-emerald-700
          "
        >
          <Compass className="h-4 w-4" />
        </div>
      )}

      <div
        className={cn(
          `
          max-w-[82%]

          rounded-2xl

          px-4
          py-3
          `,
          isGuardian
            ? `
              rounded-tl-md

              border
              border-slate-200/80

              bg-slate-50
              `
            : `
              rounded-tr-md

              bg-emerald-700

              text-white
              `,
        )}
      >
        <p
          className={cn(
            `
            text-sm
            leading-relaxed
            whitespace-pre-wrap
            `,
            isGuardian
              ? "text-slate-700"
              : "text-white",
          )}
        >
          {message.content}
        </p>

        {message.timestamp && (
          <p
            className={cn(
              `
              mt-2

              text-[10px]
              `,
              isGuardian
                ? "text-slate-400"
                : "text-emerald-100",
            )}
          >
            {message.timestamp}
          </p>
        )}
      </div>

      {!isGuardian && (
        <div
          className="
            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center

            rounded-xl

            bg-slate-100

            text-slate-500
          "
        >
          <User className="h-4 w-4" />
        </div>
      )}
    </div>
  );
}