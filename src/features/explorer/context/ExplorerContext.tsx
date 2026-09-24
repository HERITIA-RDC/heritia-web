/* eslint-disable react-refresh/only-export-components */
// Compatibility entry point: one shared provider, never a second Guardian.
export {
  GuardianProvider as ExplorerProvider,
  useGuardian as useExplorerContext,
} from "@/features/guardian/context/GuardianContext";
