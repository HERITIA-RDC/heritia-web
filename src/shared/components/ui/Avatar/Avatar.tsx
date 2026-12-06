/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useMemo, useState } from "react";

import { cn } from "@/shared/utils/cn";

import { avatarVariants } from "./avatar-variants";
import type { AvatarProps } from "./avatar.types";

/**
 * Palette officielle HERITIA.
 * Une couleur est choisie automatiquement selon le nom.
 */
const avatarColors = [
  "bg-emerald-600 text-white",
  "bg-blue-600 text-white",
  "bg-violet-600 text-white",
  "bg-amber-600 text-white",
  "bg-cyan-600 text-white",
  "bg-rose-600 text-white",
  "bg-indigo-600 text-white",
  "bg-orange-600 text-white",
];

/**
 * Génère les initiales à partir d'un nom.
 */
function getInitials(name?: string) {
  if (!name) return "?";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
}

/**
 * Retourne une couleur toujours identique pour un même nom.
 */
function getAvatarColor(name?: string) {
  if (!name) {
    return avatarColors[0];
  }

  const hash = [...name].reduce(
    (acc, char) => acc + char.charCodeAt(0),
    0
  );

  return avatarColors[hash % avatarColors.length];
}

/**
 * Retourne la couleur du statut.
 */
function getStatusColor(status?: AvatarProps["status"]) {
  switch (status) {
    case "online":
      return "bg-emerald-500";

    case "away":
      return "bg-amber-500";

    case "busy":
      return "bg-red-500";

    default:
      return "bg-slate-400";
  }
}

/**
 * Avatar officiel du Design System HERITIA.
 */
export function Avatar({
  src,
  alt,
  name,
  fallback,
  status,
  badge,
  imageProps,
  className,
  size,
  shape,
  variant,
  ...props
}: AvatarProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const initials = useMemo(
    () => fallback ?? getInitials(name),
    [fallback, name]
  );

  const backgroundColor = useMemo(
    () => getAvatarColor(name),
    [name]
  );

  const showImage = Boolean(src) && !hasError;

  return (
    <div className="relative inline-flex">
      <div
        className={cn(
          avatarVariants({
            size,
            shape,
            variant,
          }),
          !showImage && backgroundColor,
          className,
          showImage && shape !== "square" && shape !== "rounded" &&
            "heritia-avatar border-0 p-0 ring-0 shadow-none bg-transparent"
        )}
        {...props}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt ?? name ?? "Avatar"}
            className="block h-full w-full border-0 p-0 m-0 object-cover object-center"
            onError={() => setHasError(true)}
            {...imageProps}
          />
        ) : (
          <span className="uppercase">
            {initials}
          </span>
        )}
      </div>

      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white",
            getStatusColor(status)
          )}
        />
      )}

      {badge && (
        <div className="absolute -top-1 -right-1">
          {badge}
        </div>
      )}
    </div>
  );
}
