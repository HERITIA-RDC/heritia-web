import { useState } from "react";
import { Compass } from "lucide-react";
import { useGuardian } from "../context/GuardianContext";
import type { GuardianProfile } from "../types/guardian.types";
import { cn } from "@/shared/utils/cn";

export function GuardianAvatar({
  profile: preview,
  className,
}: {
  profile?: GuardianProfile;
  className?: string;
}) {
  const { profile } = useGuardian();
  const selected = preview ?? profile;
  const appearance = selected.appearance;
  const asset =
    appearance.type === "image" || appearance.type === "illustration"
      ? appearance.asset
      : appearance.type === "model-3d"
        ? appearance.thumbnail
        : undefined;
  const [failedAsset, setFailedAsset] = useState<string>();
  return (
    <span
      aria-hidden="true"
      data-guardian-profile={selected.id}
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-800",
        className,
      )}
    >
      {asset && failedAsset !== asset ? (
        <img
          src={asset}
          alt=""
          width={1024}
          height={1024}
          decoding="async"
          onError={() => setFailedAsset(asset)}
          className="h-[76%] w-[76%] object-contain"
        />
      ) : (
        <Compass className="h-[55%] w-[55%]" strokeWidth={1.4} />
      )}
    </span>
  );
}
