"use client";

import NumberFlow from "@number-flow/react";

export function AnimatedNumber({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  return (
    <NumberFlow
      value={value}
      className={className}
      willChange
      transformTiming={{ duration: 600, easing: "ease-out" }}
    />
  );
}
