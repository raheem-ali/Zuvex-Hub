// The one heading style for every section: small label, title, blue line under the title
export default function SectionHeading({ eyebrow, title, sub, light = false }: { eyebrow: string; title: string; sub?: string; light?: boolean }) {
  return (
    <div className="section-heading-wrap">
      <div className="eyebrow" style={{ color: light ? "#9db4ff" : undefined }}>{eyebrow}</div>
      <h2 className="section-heading" style={{ color: light ? "#fff" : undefined }}>{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}
