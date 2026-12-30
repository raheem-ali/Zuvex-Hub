"use client";
import { useState } from "react";

export default function ReviewForm() {
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    const body = { ...Object.fromEntries(new FormData(form)), rating };
    try {
      const res = await fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      setStatus(data.message ?? "Couldn't send your review.");
      if (res.ok) form.reset();
    } catch {
      setStatus("Couldn't send your review. Please try again.");
    }
    setBusy(false);
  }

  return (
    <form className="simple-form" onSubmit={submit}>
      <label>Your name<input name="name" required maxLength={80} /></label>
      <label>Role or organisation (optional)<input name="role" maxLength={120} /></label>
      <label className="wide">Service (optional)
        <select name="service" defaultValue="">
          <option value="">Choose a service</option>
          {["Research & Data Analysis", "Technology Solutions", "Research Services", "Design & Branding", "Research Community"].map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <fieldset className="wide star-pick">
        <legend>Your rating</legend>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" className={n <= rating ? "on" : ""} aria-label={`${n} stars`} aria-pressed={n === rating} onClick={() => setRating(n)}>★</button>
        ))}
      </fieldset>
      <label className="wide">Your review<textarea name="message" rows={4} required maxLength={600} /></label>
      {/* left empty by people, filled by spam bots */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <button type="submit" className="btn btn-primary wide" disabled={busy}>{busy ? "Sending…" : "Submit review"}</button>
      <p className="wide" role="status">{status}</p>
    </form>
  );
}
