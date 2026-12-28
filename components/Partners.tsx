const partners = [
  "Karachi Research Council", "LUMS Innovation Lab", "IBA Data Center",
  "Dow Health Institute", "NED Engineering Hub", "Aga Khan Research",
];

export default function Partners() {
  return (
    <>
      {/* ===== PARTNERS ===== */}
      <section className="section partners-section" id="partners">
        <div className="container">
          <div className="section-heading-wrap reveal">
            <div className="eyebrow" style={{ justifyContent: "center" }}>OUR NETWORK</div>
            <h2 className="section-heading">Our Community &amp; Collaborations</h2>
            <p className="section-sub">Building meaningful connections with universities, researchers, businesses, and organizations to promote innovation, knowledge sharing, and digital transformation.</p>
          </div>
          <div className="reveal-scale">
            {[false, true].map((reverse) => (
              <div key={String(reverse)} className="logo-marquee-row">
                {/* list is doubled so the -50% marquee loop is seamless */}
                <div className={`logo-marquee-track ${reverse ? "reverse" : ""}`}>
                  {[...partners, ...partners].map((name, idx) => (
                    <div key={idx} className="logo-chip">
                      <span className="lc-dot">{name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()}</span>
                      <span>{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
