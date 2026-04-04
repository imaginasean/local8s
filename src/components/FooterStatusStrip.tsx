import { useEffect, useState } from "react";

type Props = {
  messageA: string;
  messageB: string;
  segmentDurationMs: number;
  /** Changes when the segment changes — resets A/B timing. */
  segmentKey: string | number;
};

export function FooterStatusStrip({
  messageA,
  messageB,
  segmentDurationMs,
  segmentKey,
}: Props) {
  const [showSecond, setShowSecond] = useState(false);

  useEffect(() => {
    setShowSecond(false);
    const half = Math.max(120, Math.floor(segmentDurationMs / 2));
    const id = window.setTimeout(() => setShowSecond(true), half);
    return () => window.clearTimeout(id);
  }, [segmentDurationMs, segmentKey, messageA, messageB]);

  return (
    <div className="footer-status-strip" role="status">
      <span className="footer-status-strip__text" key={showSecond ? "b" : "a"}>
        {showSecond ? messageB : messageA}
      </span>
    </div>
  );
}
