import StaticImage from "./StaticImage";

export default function BrandSignature({ compact = false, botanical = false, eager = false }: { compact?: boolean; botanical?: boolean; eager?: boolean }) {
  return <span className={`brand-signature${compact ? " compact" : ""}${botanical ? " brand-botanical" : ""}`} role="img" aria-label="Zielona Marka">
    <StaticImage className="brand-apple" src="/logo-fern-automation-white.svg" width={96} height={98} alt="Logo Zielona Marka" loading={eager ? "eager" : "lazy"} />
    <span className="brand-wordmark"><b>ZIELONA</b><b>MARKA</b><small><span>STRONY I SKLEPY WWW · SYSTEMY CRM · DTP</span><span>DLA FIRM</span></small></span>
  </span>;
}
