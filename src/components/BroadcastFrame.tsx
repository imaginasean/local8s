import type { ReactNode } from "react";
import { ClockDateBlock } from "@/components/ClockDateBlock";
import { FooterStatusStrip } from "@/components/FooterStatusStrip";
import { HeaderTitle } from "@/components/HeaderTitle";
import { LogoPlaque } from "@/components/LogoPlaque";

type Props = {
  title: string;
  footerMessageA: string;
  footerMessageB: string;
  segmentDurationMs: number;
  segmentKey: string | number;
  children: ReactNode;
  logoSrc?: string;
};

/** Header + main + footer inside the 16:9 stage (see BroadcastStage). */
export function BroadcastFrame({
  title,
  footerMessageA,
  footerMessageB,
  segmentDurationMs,
  segmentKey,
  children,
  logoSrc,
}: Props) {
  return (
    <div className="broadcast-frame-root">
      <header className="broadcast-frame__header">
        <div className="broadcast-frame__logo">
          <LogoPlaque logoSrc="/assets/imgn8sn_raw.png" />
        </div>
        <div className="broadcast-frame__title-wrap">
          <HeaderTitle>{title}</HeaderTitle>
        </div>
        <div className="broadcast-frame__clock">
          <ClockDateBlock />
        </div>
      </header>
      <main className="broadcast-frame__main">{children}</main>
      <FooterStatusStrip
        messageA={footerMessageA}
        messageB={footerMessageB}
        segmentDurationMs={segmentDurationMs}
        segmentKey={segmentKey}
      />
    </div>
  );
}
