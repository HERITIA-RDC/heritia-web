import { useEffect, useState } from "react";
import { Loader } from "@/shared/components/feedback/Loader";

// Le seuil évite un flash lorsque le module est déjà présent dans le cache.
export function RoutePending({
  dashboard = false,
  label = "Ouverture de votre espace…",
}: {
  dashboard?: boolean;
  label?: string;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 140);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;
  if (dashboard)
    return (
      <div
        role="status"
        aria-label={label}
        className="space-y-5 animate-pulse motion-reduce:animate-none"
      >
        <div className="h-56 rounded-3xl bg-emerald-100" />
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="h-32 rounded-2xl bg-slate-200" />
          <div className="h-32 rounded-2xl bg-slate-200" />
          <div className="h-32 rounded-2xl bg-slate-200" />
        </div>
        <div className="h-64 rounded-2xl bg-slate-200" />
      </div>
    );
  return <Loader label={label} />;
}
