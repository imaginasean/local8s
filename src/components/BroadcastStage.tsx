import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Fixed 16:9 “video” stage; scales to fit viewport while preserving ratio. */
export function BroadcastStage({ children, className = "" }: Props) {
  return (
    <div className={`broadcast-stage-outer ${className}`.trim()}>
      <div className="broadcast-stage-inner">
        <div className="broadcast-crt-scanlines" aria-hidden />
        <div className="broadcast-stage-stack">{children}</div>
      </div>
    </div>
  );
}
