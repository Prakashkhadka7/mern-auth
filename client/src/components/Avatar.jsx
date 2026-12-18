import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Avatar({ src, name, className }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || src === failedSrc) {
    return (
      <span aria-hidden="true" className={cn("grid shrink-0 place-items-center rounded-full bg-primary font-semibold text-primary-foreground", className)}>
        {(name || "?").charAt(0).toUpperCase()}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt=""
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={cn("shrink-0 rounded-full bg-secondary object-cover", className)}
    />
  );
}
