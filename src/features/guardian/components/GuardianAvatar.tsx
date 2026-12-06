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
        "heritia-avatar relative inline-flex h-8 w-8 aspect-square shrink-0 items-center justify-center overflow-hidden rounded-full border-0 bg-transparent p-0 shadow-none ring-0 text-[var(--heritia-green)]",
        className,
      )}
    >
      {asset && failedAsset !== asset ? (
        <img
          src={asset}
          alt=""
          loading={preview ? "lazy" : "eager"}
          decoding="async"
          onError={() => setFailedAsset(asset)}
          className={cn(
            "absolute block max-w-none border-0 p-0 m-0 object-cover object-center",
            selected.id === "heritia"
              ? "inset-0 h-full w-full"
              : "-left-[40%] -top-[40%] h-[180%] w-[180%]",
          )}
        />
      ) : (
        <Compass className="h-[55%] w-[55%]" strokeWidth={1.4} />
      )}
    </span>
  );
}
