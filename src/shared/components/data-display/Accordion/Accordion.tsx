/* eslint-disable react-hooks/exhaustive-deps */
import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

import {
  ChevronDown,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";
import React from "react";

interface AccordionContextValue {
  openItems: string[];
  toggleItem: (value: string) => void;
  multiple: boolean;
}

const AccordionContext =
  createContext<AccordionContextValue | null>(null);

function useAccordionContext() {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error(
      "Accordion components must be used inside <Accordion>.",
    );
  }

  return context;
}

export interface AccordionProps {
  children: React.ReactNode;

  defaultValue?: string | string[];

  value?: string | string[];

  onValueChange?: (
    value: string | string[],
  ) => void;

  multiple?: boolean;

  className?: string;
}

export function Accordion({
  children,
  defaultValue,
  value,
  onValueChange,
  multiple = false,
  className,
}: AccordionProps) {
  const initialValue = Array.isArray(defaultValue)
    ? defaultValue
    : defaultValue
      ? [defaultValue]
      : [];

  const [internalOpenItems, setInternalOpenItems] =
    useState<string[]>(initialValue);

  const controlledOpenItems =
    value === undefined
      ? internalOpenItems
      : Array.isArray(value)
        ? value
        : value
          ? [value]
          : [];

  function toggleItem(itemValue: string) {
    let nextItems: string[];

    const isOpen =
      controlledOpenItems.includes(itemValue);

    if (isOpen) {
      nextItems = controlledOpenItems.filter(
        (item) => item !== itemValue,
      );
    } else if (multiple) {
      nextItems = [
        ...controlledOpenItems,
        itemValue,
      ];
    } else {
      nextItems = [itemValue];
    }

    if (value === undefined) {
      setInternalOpenItems(nextItems);
    }

    if (onValueChange) {
      onValueChange(
        multiple
          ? nextItems
          : (nextItems[0] ?? ""),
      );
    }
  }

  const contextValue = useMemo(
    () => ({
      openItems: controlledOpenItems,
      toggleItem,
      multiple,
    }),
    [controlledOpenItems, multiple],
  );

  return (
    <AccordionContext.Provider
      value={contextValue}
    >
      <div
        className={cn(
          "w-full space-y-3",
          className,
        )}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps {
  value: string;

  children: React.ReactNode;

  disabled?: boolean;

  locked?: boolean;

  className?: string;
}

export function AccordionItem({
  value,
  children,
  disabled = false,
  locked = false,
  className,
}: AccordionItemProps) {
  const {
    openItems,
  } = useAccordionContext();

  const isOpen =
    openItems.includes(value);

  return (
    <div
      data-state={isOpen ? "open" : "closed"}
      className={cn(
        `
        overflow-hidden
        rounded-2xl

        border
        border-slate-200/80

        bg-white

        shadow-sm

        transition-all
        duration-300

        hover:border-slate-300
        hover:shadow-md

        data-[state=open]:border-emerald-200
        data-[state=open]:shadow-[0_12px_35px_rgba(16,185,129,0.08)]
        `,
        disabled &&
          "pointer-events-none opacity-60",
        className,
      )}
    >
      {React.Children.map(
        children,
        (child) => {
          if (
            React.isValidElement(child)
          ) {
            return React.cloneElement(
              child as React.ReactElement<{
                itemValue?: string;
                isOpen?: boolean;
                disabled?: boolean;
                locked?: boolean;
              }>,
              {
                itemValue: value,
                isOpen,
                disabled,
                locked,
              },
            );
          }

          return child;
        },
      )}
    </div>
  );
}

export interface AccordionTriggerProps {
  children: React.ReactNode;

  itemValue?: string;

  isOpen?: boolean;

  disabled?: boolean;

  locked?: boolean;

  className?: string;
}

export function AccordionTrigger({
  children,
  itemValue,
  isOpen = false,
  disabled = false,
  locked = false,
  className,
}: AccordionTriggerProps) {
  const {
    toggleItem,
  } = useAccordionContext();

  if (!itemValue) {
    return null;
  }

  return (
    <button
      type="button"
      disabled={
        disabled || locked
      }
      aria-expanded={isOpen}
      onClick={() =>
        toggleItem(itemValue)
      }
      className={cn(
        `
        group

        flex
        w-full
        items-center
        gap-4

        px-5
        py-4

        text-left

        outline-none

        transition-all
        duration-300

        hover:bg-slate-50

        focus-visible:ring-2
        focus-visible:ring-emerald-500
        focus-visible:ring-inset
        `,
        isOpen &&
          "bg-emerald-50/40",
        locked &&
          "cursor-not-allowed",
        className,
      )}
    >
      {/* Discovery marker */}

      <span
        className={cn(
          `
          flex
          h-9
          w-9
          shrink-0
          items-center
          justify-center

          rounded-xl

          bg-slate-100

          text-slate-500

          transition-all
          duration-300
          `,
          isOpen &&
            `
            bg-emerald-100
            text-emerald-700
            `,
        )}
      >
        {locked ? (
          <LockKeyhole className="h-4 w-4" />
        ) : (
          <Sparkles
            className={cn(
              "h-4 w-4 transition-transform duration-300",
              isOpen &&
                "rotate-12",
            )}
          />
        )}
      </span>

      {/* Content */}

      <span className="min-w-0 flex-1">
        <span
          className="
            block
            text-sm
            font-semibold
            text-slate-900
          "
        >
          {children}
        </span>

        {locked && (
          <span
            className="
              mt-1
              block
              text-xs
              text-slate-400
            "
          >
            Continuez votre exploration
            pour découvrir cette partie.
          </span>
        )}
      </span>

      {/* Chevron */}

      <ChevronDown
        className={cn(
          `
          h-5
          w-5
          shrink-0

          text-slate-400

          transition-transform
          duration-300
          `,
          isOpen &&
            "rotate-180 text-emerald-700",
        )}
      />
    </button>
  );
}

export interface AccordionContentProps {
  children: React.ReactNode;

  itemValue?: string;

  isOpen?: boolean;

  className?: string;
}

export function AccordionContent({
  children,
  isOpen = false,
  className,
}: AccordionContentProps) {
  return (
    <div
      data-state={
        isOpen ? "open" : "closed"
      }
      className={cn(
        `
        grid

        transition-[grid-template-rows]
        duration-300
        ease-in-out

        `,
        isOpen
          ? "grid-rows-[1fr]"
          : "grid-rows-[0fr]",
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <div
          className={cn(
            `
            border-t
            border-slate-100

            px-5
            pb-5
            pl-18
            pt-4

            text-sm
            leading-7
            text-slate-600
            `,
            className,
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}