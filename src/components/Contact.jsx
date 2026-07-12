import { useState } from "react";
import Reveal from "./Reveal.jsx";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("Fill in every field first.");
      return;
    }
    // Wire this up to a /api/contact route on the backend when you're ready.
    setStatus(`Thanks ${form.name.split(" ")[0]} — we'll reply within a day.`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact" id="contact">
      <div className="container contact-inner">
        <div>
          <Reveal>
            <span className="eyebrow" style={{ color: "var(--lime)" }}>
              Get in touch
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2>Catering, franchising, or just a flavor request?</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p>Tell us what's on your mind — a real person reads every message.</p>
          </Reveal>
        </div>

        <Reveal delay={0.1} direction="left">
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="4" value={form.message} onChange={handleChange} placeholder="What's the occasion?" />
            </div>
            <button type="submit" className="btn btn-light">
              Send message
            </button>
            <p className="form-status">{status}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
