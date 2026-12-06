import { useMemo } from "react";
import { calculatePasswordStrength } from "../components/PasswordStrength/PasswordStrength";

export function usePasswordStrength(password: string) {
  return useMemo(() => calculatePasswordStrength(password), [password]);
}

export default usePasswordStrength;
