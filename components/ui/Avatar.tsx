import Image from "next/image";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

/** Round profile photo (zoomed on the face), or a monogram until `profile.avatar` is set. */
export function Avatar({ size = 56, className }: { size?: number; className?: string }) {
  return (
    <div
      className={cn(
        "relative shrink-0 rounded-full bg-[conic-gradient(from_210deg,rgb(var(--accent-rgb)/0.9),rgb(var(--accent-rgb)/0.05),rgb(var(--accent-rgb)/0.6))] p-[2px]",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {profile.avatar ? (
        <div className="size-full overflow-hidden rounded-full bg-surface-2">
          <Image
            src={profile.avatar}
            alt={`Portrait of ${profile.name}`}
            width={size * 3}
            height={size * 3}
            priority
            className="size-full origin-[50%_30%] scale-[1.45] object-cover object-[50%_22%]"
          />
        </div>
      ) : (
        <div
          role="img"
          aria-label={`${profile.name} — profile photo placeholder`}
          className="grid size-full place-items-center rounded-full bg-surface-2 font-mono font-medium text-fg"
          style={{ fontSize: size * 0.32 }}
        >
          {profile.initials}
        </div>
      )}
    </div>
  );
}
