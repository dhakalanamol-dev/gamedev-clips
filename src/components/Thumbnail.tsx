"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export function Thumbnail({ alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className="flex h-full items-center justify-center text-sm text-muted">Thumbnail unavailable</span>;
  }
  return <Image {...props} alt={alt} onError={() => setFailed(true)} />;
}
