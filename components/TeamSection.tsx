/* eslint-disable @next/next/no-img-element */
import type { TeamItem } from "./Homepage";

export default function TeamSection({ team }: { team: TeamItem[] }) {
  if (!team.length) return null;
  return (
    <section className="section" id="team">
      <div className="container">
        <div className="section-heading-wrap">
          <div className="eyebrow">MEET THE TEAM</div>
          <h2 className="section-heading">Our Team</h2>
          <p className="section-sub">A dedicated team of researchers, developers, and creative professionals driving innovation at Zuvex Hub.</p>
        </div>
        <div className="team-grid">
          {team.map((m) => (
            <div key={m.id} className="team-card">
              <div className="team-photo">
                {m.photo_url && <img src={m.photo_url} alt={m.name} />}
                {m.linkedin_url && (
                  <div className="team-overlay">
                    <div className="team-socials">
                      <a href={m.linkedin_url} target="_blank" rel="noreferrer" aria-label={`${m.name} on LinkedIn`}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.9 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.85c0-1.63-.03-3.73-2.27-3.73-2.28 0-2.63 1.78-2.63 3.6V23H8.5V8.5z" /></svg>
                      </a>
                    </div>
                  </div>
                )}
              </div>
              <div className="team-body">
                <h4>{m.name}</h4>
                <span className="team-role">{m.role}</span>
                <p>{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
