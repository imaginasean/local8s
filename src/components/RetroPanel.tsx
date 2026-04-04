import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export function RetroPanel({ children, className = "" }: Props) {
  return <div className={`retro-panel ${className}`.trim()}>{children}</div>;
}
