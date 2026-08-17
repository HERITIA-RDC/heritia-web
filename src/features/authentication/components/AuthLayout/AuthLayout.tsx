import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

interface AuthLayoutProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl";
  showBackground?: boolean;
  [key: string]: unknown;
}

const maxWidthClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
};

export function AuthLayout({
  children,
  className,
  contentClassName,
  maxWidth = "md",
  showBackground = true,
}: AuthLayoutProps) {
  return (
    <main
      className={cn(
        `
          relative
          flex
          min-h-screen
          w-full
          items-center
          justify-center
          overflow-hidden
          px-4
          py-8

          sm:px-6
          sm:py-10

          lg:px-8
        `,
        showBackground && "bg-[#F8FAF8]",
        className,
      )}
    >
      {/* ================================================
          SUBTLE BACKGROUND DECORATION
      ================================================= */}

      {showBackground && (
        <>
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              -left-32
              -top-32
              h-72
              w-72
              rounded-full
              bg-emerald-100/50
              blur-3xl
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              -bottom-40
              -right-32
              absolute
              h-80
              w-80
              rounded-full
              bg-emerald-50
              blur-3xl
            "
          />
        </>
      )}

      {/* ================================================
          CONTENT
      ================================================= */}

      <div
        className={cn(
          `
            relative
            z-10
            w-full
          `,
          maxWidthClasses[maxWidth],
          contentClassName,
        )}
      >
        {children}
      </div>
    </main>
  );
}