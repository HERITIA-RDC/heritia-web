/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  TriangleAlert,
  X,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";

import { alertVariants } from "./alert-variants";
import type { AlertProps } from "./alert.types";

/**
 * Contexte interne du composant Alert.
 */
interface AlertContextValue {
  variant: NonNullable<AlertProps["variant"]>;
}

const AlertContext = createContext<AlertContextValue>({
  variant: "info",
});

/**
 * Retourne l'icône par défaut selon la variante.
 */
function DefaultIcon({
  variant,
}: {
  variant: NonNullable<AlertProps["variant"]>;
}) {
  const className = "h-5 w-5 shrink-0";

  const icons = {
    info: <Info className={className} />,
    success: <CheckCircle2 className={className} />,
    warning: <TriangleAlert className={className} />,
    danger: <AlertCircle className={className} />,
  };

  return icons[variant];
}

/**
 * Composant principal Alert.
 */
function Root({
  className,
  variant = "info",
  size,
  appearance,
  title,
  description,
  icon,
  action,
  dismissible = false,
  onDismiss,
  children,
  ...props
}: AlertProps) {
  const hasCustomLayout = Boolean(children);

  return (
    <AlertContext.Provider value={{ variant: variant ?? "info" }}>
      <div
        className={cn(
          alertVariants({
            variant,
            size,
            appearance,
          }),
          className
        )}
        role="alert"
        {...props}
      >
        {hasCustomLayout ? (
          children
        ) : (
          <>
            <Icon>
              {icon}
            </Icon>

            <Content>
              {title && (
                <Title>
                  {title}
                </Title>
              )}

              {description && (
                <Description>
                  {description}
                </Description>
              )}
            </Content>

            {(action || dismissible) && (
              <Action>
                {action}

                {dismissible && (
                  <button
                    type="button"
                    onClick={onDismiss}
                    className="rounded-lg p-1 transition-colors hover:bg-black/5"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </Action>
            )}
          </>
        )}
      </div>
    </AlertContext.Provider>
  );
}

/**
 * Icône.
 */
function Icon({
  children,
}: {
  children?: React.ReactNode;
}) {
  const { variant } = useContext(AlertContext);

  return (
    <div className="mt-0.5 shrink-0">
      {children ?? <DefaultIcon variant={variant} />}
    </div>
  );
}

/**
 * Contenu.
 */
function Content({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      {children}
    </div>
  );
}

/**
 * Titre.
 */
function Title({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h4 className="font-semibold leading-none">
      {children}
    </h4>
  );
}

/**
 * Description.
 */
function Description({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <p className="text-sm opacity-90">
      {children}
    </p>
  );
}

/**
 * Zone d'action.
 */
function Action({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="ml-auto flex items-center gap-2">
      {children}
    </div>
  );
}

export const Alert = Object.assign(Root, {
  Icon,
  Content,
  Title,
  Description,
  Action,
});