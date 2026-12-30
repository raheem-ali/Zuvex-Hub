"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Link from "next/link";
import {
  User, Mail, MessageCircle, Briefcase, Landmark, GraduationCap, FlaskConical, Globe, Image as ImageIcon,
  UploadCloud, ShieldCheck, Users, BookOpen, Handshake, Folder, Send, Library,
} from "lucide-react";
import { useStats, type StatKey } from "./StatsProvider";

const WHATSAPP = "923000141342";
const MAX_PHOTO = 3 * 1024 * 1024;

const stats: { key: StatKey; label: string; icon: typeof Users }[] = [
  { key: "researchers", label: "Research Members", icon: Users },
  { key: "publications", label: "Publications", icon: BookOpen },
  { key: "partners", label: "Partner Institutions", icon: Landmark },
  { key: "projects", label: "Projects", icon: Folder },
];

const why = [
  { icon: Users, title: "Research Networking", text: "Connect with researchers and academics from diverse institutions." },
  { icon: BookOpen, title: "Research Visibility", text: "Showcase your research, publications, and academic contributions." },
  { icon: Handshake, title: "Research Collaboration", text: "Explore collaborative research opportunities and work on impactful projects." },
  { icon: GraduationCap, title: "Professional Growth", text: "Enhance your research skills through knowledge sharing, workshops, and community events." },
];

const qualifications = ["Intermediate", "Bachelor’s", "Master’s", "MPhil / MS", "PhD", "Postdoctoral", "Other"];

const profiles = [
  { name: "LinkedIn Profile", mark: "in", color: "#0a66c2", hint: "https://www.linkedin.com/in/..." },
  { name: "Google Scholar Profile", mark: "G", color: "#4285f4", hint: "https://scholar.google.com/citations?..." },
  { name: "ResearchGate Profile", mark: "RG", color: "#0d9488", hint: "https://www.researchgate.net/profile/..." },
  { name: "ORCID Profile", mark: "iD", color: "#6a9a1f", hint: "https://orcid.org/..." },
];

function Field({ label, icon, required, wide, children }: { label: string; icon: React.ReactNode; required?: boolean; wide?: boolean; children: React.ReactNode }) {
  return (
    <label className={wide ? "wide" : undefined}>
      <span>{label}{required && <b> *</b>}</span>
      <span className="join-input">{icon}{children}</span>
    </label>
  );
}

export default function JoinCommunity() {
  const numbers = useStats();
  const [photo, setPhoto] = useState<{ name: string; url: string } | null>(null);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function choose(file?: File) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return setError("Please choose a JPG, PNG or WebP image.");
    if (file.size > MAX_PHOTO) return setError("The photo must be 3 MB or smaller.");
    setError("");
    setPhoto({ name: file.name, url: URL.createObjectURL(file) });
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!photo) return setError("Please add your profile photograph.");
    const data = new FormData(e.currentTarget);
    const block = (title: string, names: string[]) => {
      const lines = names.map((n) => [n, String(data.get(n) ?? "").trim()]).filter(([, v]) => v).map(([n, v]) => `• ${n}: ${v}`);
      return lines.length ? `\n\n*${title}*\n${lines.join("\n")}` : "";
    };
    const message =
      "Assalam o Alaikum, Zuvex Hub Team.\n\nI would like to apply for membership of the Zuvex Hub Research Community." +
      block("Personal & Academic Information", ["Full Name", "Email Address", "WhatsApp Number", "Designation / Academic Status", "University / Institution", "Highest Qualification", "Research Field / Interests"]) +
      block("Professional & Research Profiles", profiles.map((p) => p.name)) +
      "\n\nI will attach my profile photograph in this chat.\nI agree to the publication of my professional profile and photograph on the Zuvex Hub website upon membership approval.\n\nThank you.";
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    setSent(true);
    if (!window.open(url, "_blank")) window.location.href = url;
  }

  return (
    <>
      <div className="container">
        <ul className="join-stats">
          {stats.map(({ key, label, icon: Icon }) => (
            <li key={key}>
              <span><Icon size={24} /></span>
              <div><strong>{numbers[key].value.toLocaleString("en-US")}{numbers[key].suffix}</strong><small>{label}</small></div>
            </li>
          ))}
        </ul>
      </div>

      <section className="section">
        <div className="container">
          <div className="join-title">
            <h2>Become a Community Member</h2>
            <p>Complete the application below to begin your journey with Zuvex Hub Research Community.</p>
          </div>

          <div className="join-layout">
            <form className="join-card join-form" onSubmit={submit}>
              <h3><User size={20} /> Personal &amp; Academic Information</h3>
              <Field label="Full Name" required icon={<User size={17} />}><input name="Full Name" required maxLength={100} placeholder="Enter your full name" /></Field>
              <Field label="Email Address" required icon={<Mail size={17} />}><input name="Email Address" type="email" required maxLength={120} placeholder="Enter your email address" /></Field>
              <Field label="WhatsApp Number" required icon={<MessageCircle size={17} />}><input name="WhatsApp Number" type="tel" required pattern="[0-9+ \-]{7,20}" placeholder="+92 300 0000000" /></Field>
              <Field label="Designation / Academic Status" required icon={<Briefcase size={17} />}><input name="Designation / Academic Status" required maxLength={100} placeholder="e.g. Research Scholar, Lecturer" /></Field>
              <Field label="University / Institution" required icon={<Landmark size={17} />}><input name="University / Institution" required maxLength={150} placeholder="Enter university or institution name" /></Field>
              <Field label="Highest Qualification" required icon={<GraduationCap size={17} />}>
                <select name="Highest Qualification" required defaultValue="">
                  <option value="" disabled>Select qualification</option>
                  {qualifications.map((q) => <option key={q}>{q}</option>)}
                </select>
              </Field>
              <Field label="Research Field / Interests" required wide icon={<FlaskConical size={17} />}><textarea name="Research Field / Interests" required rows={2} maxLength={300} placeholder="e.g. Artificial Intelligence, Data Science, Education, Public Health" /></Field>

              <h3><Globe size={20} /> Professional &amp; Research Profiles <em>(Optional)</em></h3>
              {profiles.map((p) => (
                <Field key={p.name} label={p.name} icon={<i style={{ color: p.color }}>{p.mark}</i>}><input name={p.name} type="url" maxLength={200} placeholder={p.hint} /></Field>
              ))}

              <h3><ImageIcon size={20} /> Profile Photograph <b>*</b></h3>
              <label className="join-drop wide" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); choose(e.dataTransfer.files[0]); }}>
                {photo ? <img src={photo.url} alt="Your selected photograph" /> : <UploadCloud size={36} />}
                <strong>{photo ? photo.name : "Upload Profile Photo"}</strong>
                <small>Drag and drop or click to choose an image</small>
                <small>JPG, PNG or WebP • Maximum 3 MB</small>
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => choose(e.target.files?.[0])} />
              </label>
              {error && <p className="join-error wide" role="alert">{error}</p>}

              <label className="join-consent wide">
                <input type="checkbox" required />
                <span>I agree to the publication of my professional profile and photograph on the Zuvex Hub website upon membership approval. <b>*</b></span>
              </label>

              <button type="submit" className="btn btn-primary join-submit wide"><MessageCircle size={18} /> Submit Application via WhatsApp</button>
              {sent && <p className="join-next wide" role="status">WhatsApp is opening with your details. Attach your photo there, then press send.</p>}
              <p className="join-private wide"><ShieldCheck size={16} /> Your personal contact information will remain private and will not be displayed on the public website.</p>
            </form>

            <aside>
              <div className="join-card">
                <div className="join-why-head">
                  <Users size={34} />
                  <div><h3>Why Join Our Community?</h3><p>Be part of a vibrant network of researchers and professionals.</p></div>
                </div>
                {why.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="join-why">
                    <span><Icon size={24} /></span>
                    <div><h4>{title}</h4><p>{text}</p></div>
                  </div>
                ))}
              </div>
              <div className="join-card join-help">
                <Library size={52} />
                <h3>Have Questions?</h3>
                <p>Feel free to contact our team for any assistance regarding community membership.</p>
                <Link href="/contact" className="btn btn-primary"><Send size={16} /> Contact Us</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
