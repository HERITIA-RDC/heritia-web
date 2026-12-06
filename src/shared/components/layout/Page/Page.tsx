import type {
  ReactNode,
} from "react";

import {
  cn,
} from "@/shared/utils/cn";

export interface PageProps {
  /**
   * Main page content.
   */
  children: ReactNode;

  /**
   * Optional breadcrumb or orientation component.
   */
  breadcrumb?: ReactNode;

  /**
   * Small contextual text displayed above the title.
   */
  eyebrow?: ReactNode;

  /**
   * Main page title.
   */
  title?: ReactNode;

  /**
   * Supporting text displayed below the title.
   */
  description?: ReactNode;

  /**
   * Optional actions displayed on the right
   * side of the page header.
   */
  actions?: ReactNode;

  /**
   * Optional content displayed between the
   * breadcrumb and the page header.
   */
  topContent?: ReactNode;

  /**
   * Optional content displayed below the page header
   * and above the main content.
   */
  headerContent?: ReactNode;

  /**
   * Controls the maximum width of the page.
   */
  size?:
    | "default"
    | "wide"
    | "full";

  /**
   * Controls vertical spacing.
   */
  spacing?:
    | "compact"
    | "default"
    | "comfortable";

  /**
   * Allows pages to remove the default horizontal padding.
   */
  noPadding?: boolean;

  /**
   * Makes the page fill the available viewport height.
   */
  minHeight?: boolean;

  /**
   * Additional classes for the root element.
   */
  className?: string;

  /**
   * Additional classes for the page content.
   */
  contentClassName?: string;

  /**
   * Additional classes for the page header.
   */
  headerClassName?: string;
}

const sizeClasses = {
  default: `
    max-w-7xl
  `,
  wide: `
    max-w-[1440px]
  `,
  full: `
    max-w-none
  `,
} as const;

const spacingClasses = {
  compact: `
    py-6
    sm:py-8
  `,
  default: `
    py-8
    sm:py-10
    lg:py-12
  `,
  comfortable: `
    py-10
    sm:py-14
    lg:py-16
  `,
} as const;

export function Page({
  children,
  breadcrumb,
  eyebrow,
  title,
  description,
  actions,
  topContent,
  headerContent,
  size = "default",
  spacing = "default",
  noPadding = false,
  minHeight = true,
  className,
  contentClassName,
  headerClassName,
}: PageProps) {
  const hasHeader =
    eyebrow ||
    title ||
    description ||
    actions;

  return (
    <main
      className={cn(
        `
        w-full
        `,
        minHeight &&
          `
          min-h-[calc(100vh-4rem)]
          `,
        className,
      )}
    >
      <div
        className={cn(
          `
          mx-auto
          w-full
          `,
          sizeClasses[size],
          !noPadding && `
            px-4
            sm:px-6
            lg:px-8
            xl:px-10
          `,
        )}
      >
        <div
          className={cn(
            `
            w-full
            `,
            spacingClasses[spacing],
          )}
        >
          {/* =================================================
              BREADCRUMB
          ================================================== */}

          {breadcrumb && (
            <div
              className="
                mb-6
                sm:mb-8
              "
            >
              {breadcrumb}
            </div>
          )}

          {/* =================================================
              TOP CONTENT
          ================================================== */}

          {topContent && (
            <div
              className="
                mb-6
                sm:mb-8
              "
            >
              {topContent}
            </div>
          )}

          {/* =================================================
              PAGE HEADER
          ================================================== */}

          {hasHeader && (
            <header
              className={cn(
                `
                mb-8
                flex
                flex-col
                gap-6

                lg:mb-10
                lg:flex-row
                lg:items-end
                lg:justify-between
                `,
                headerClassName,
              )}
            >
              {/* Header information */}

              <div
                className="
                  min-w-0
                  max-w-3xl
                "
              >
                {eyebrow && (
                  <div
                    className="
                      mb-3

                      flex
                      items-center
                      gap-2

                      text-xs
                      font-bold
                      uppercase
                      tracking-[0.16em]

                      text-emerald-700
                    "
                  >
                    <span
                      aria-hidden="true"
                      className="
                        h-1.5
                        w-1.5
                        shrink-0

                        rounded-full

                        bg-emerald-500
                      "
                    />

                    <span>
                      {eyebrow}
                    </span>
                  </div>
                )}

                {title && (
                  <h1
                    className="
                      text-3xl
                      font-bold
                      tracking-tight

                      text-[var(--heritia-blue)]

                      sm:text-4xl

                      lg:text-5xl
                    "
                  >
                    {title}
                  </h1>
                )}

                {description && (
                  <p
                    className="
                      mt-3
                      max-w-2xl

                      text-sm
                      leading-7

                      text-slate-500

                      sm:text-base
                    "
                  >
                    {description}
                  </p>
                )}
              </div>

              {/* Actions */}

              {actions && (
                <div
                  className="
                    flex
                    shrink-0
                    flex-wrap
                    items-center
                    gap-2
                  "
                >
                  {actions}
                </div>
              )}
            </header>
          )}

          {/* =================================================
              OPTIONAL HEADER CONTENT
          ================================================== */}

          {headerContent && (
            <div
              className="
                mb-8
                sm:mb-10
              "
            >
              {headerContent}
            </div>
          )}

          {/* =================================================
              MAIN CONTENT
          ================================================== */}

          <div
            className={cn(
              `
              w-full
              `,
              contentClassName,
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}