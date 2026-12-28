import StatsBand from "../../components/StatsBand";

const cards = [
  ["WhatsApp", "+92 300 0141342", "Chat on WhatsApp", "https://wa.me/923000141342"],
  ["Phone Call", "+92 300 0141342", "Call Now", "tel:+923000141342"],
  ["Email", "zuvexhub@gmail.com", "Send Email", "mailto:zuvexhub@gmail.com"],
];

export default function Page() {
  return (
    <>
      <section className="simple-hero"><h1>Contact Us</h1><p>Let’s connect and bring your ideas to life.</p></section>
      <StatsBand />
      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <h2>Get in Touch</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20, marginTop: 24 }}>
            {cards.map(([title, value, cta, href]) => (
              <div key={title} style={{ border: "1px solid #e3e7f0", borderRadius: 12, padding: 28 }}>
                <h3>{title}</h3><p>{value}</p>
                <a className="btn btn-primary" href={href}>{cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
