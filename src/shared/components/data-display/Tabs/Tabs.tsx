/* eslint-disable react-refresh/only-export-components */

import {
  createContext,
  useContext,
} from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import type { TabsProps as RadixTabsProps } from "@radix-ui/react-tabs";

import { cn } from "@/shared/utils/cn";

import {
  tabsListVariants,
  tabsTriggerVariants,
} from "./tabs-variants";

import type {
  TabsListProps,
  TabsTriggerProps,
  TabsContentProps,
} from "./tabs.types";

/**
 * Contexte interne permettant aux Trigger d'hériter
 * automatiquement du style défini sur Tabs.List.
 */
interface TabsContextValue {
  variant: Exclude<TabsListProps["variant"], null | undefined>;
  size: Exclude<TabsListProps["size"], null | undefined>;
}

const TabsContext = createContext<TabsContextValue>({
  variant: "pill",
  size: "md",
});

/**
 * Racine du composant Tabs.
 */
function Root({
  children,
  className,
  ...props
}: RadixTabsProps) {
  return (
    <TabsPrimitive.Root
      className={cn("w-full", className)}
      {...props}
    >
      {children}
    </TabsPrimitive.Root>
  );
}

/**
 * Liste des onglets.
 */
function List({
  className,
  variant, // may be null in props
  size, // may be null in props
  children,
  ...props
}: TabsListProps) {
  const appliedVariant = (variant ?? "pill") as Exclude<
    TabsListProps["variant"],
    null | undefined
  >;
  const appliedSize = (size ?? "md") as Exclude<
    TabsListProps["size"],
    null | undefined
  >;

  return (
    <TabsContext.Provider
      value={{
        variant: appliedVariant,
        size: appliedSize,
      }}
    >
      <TabsPrimitive.List
        className={cn(
          tabsListVariants({
            variant: appliedVariant,
            size: appliedSize,
          }),
          className
        )}
        {...props}
      >
        {children}
      </TabsPrimitive.List>
    </TabsContext.Provider>
  );
}

/**
 * Bouton d'un onglet.
 */
function Trigger({
  className,
  variant,
  size,
  icon,
  badge,
  children,
  ...props
}: TabsTriggerProps) {
  const context = useContext(TabsContext);

  const appliedVariant = (variant || context.variant) as TabsContextValue["variant"];
  const appliedSize = (size || context.size) as TabsContextValue["size"];

  return (
    <TabsPrimitive.Trigger
      className={cn(
        tabsTriggerVariants({
          variant: appliedVariant,
          size: appliedSize,
        }),
        className
      )}
      {...props}
    >
      {icon}

      <span>{children}</span>

      {badge}

    </TabsPrimitive.Trigger>
  );
}

/**
 * Contenu d'un onglet.
 */
function Content({
  className,
  children,
  ...props
}: TabsContentProps) {
  return (
    <TabsPrimitive.Content
      className={cn(
        "mt-6 outline-none focus-visible:ring-0",
        className
      )}
      {...props}
    >
      {children}
    </TabsPrimitive.Content>
  );
}

export const Tabs = Object.assign(Root, {
  List,
  Trigger,
  Content,
});