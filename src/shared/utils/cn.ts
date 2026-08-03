import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/*Fusionne plusieurs classes CSS en supprimant
 * automatiquement les conflits Tailwind.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}