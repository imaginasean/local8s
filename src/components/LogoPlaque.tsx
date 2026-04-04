type Props = {
  /** Optional image inside plaque; text fallback when omitted. */
  logoSrc?: string;
};

export function LogoPlaque({ logoSrc }: Props) {
  return (
    <div className="logo-plaque" aria-label="Imgn8sn">
      {logoSrc ? (
        <img className="logo-plaque__img" src={logoSrc} alt="" />
      ) : (
        <span className="logo-plaque__text">Imgn8sn</span>
      )}
    </div>
  );
}
