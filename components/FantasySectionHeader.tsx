export default function FantasySectionHeader({
  chapter,
  label,
  titlePrefix,
  titleAccent,
  subtitle,
}: {
  chapter: string;
  label: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle?: string;
}) {
  return (
    <header className="section-head">
      <span className="chapter-pill">
        <span className="rune" aria-hidden="true">◆</span> {chapter} · {label} <span className="rune" aria-hidden="true">◆</span>
      </span>
      <h2 className="section-title">
        {titlePrefix} <em>{titleAccent}</em>
      </h2>
      <div className="golden-divider" aria-hidden="true">
        <span />
        <i>◇ ◆ ◇</i>
        <span />
      </div>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}
