import Reveal from "./Reveal.jsx";

const testimonials = [
  {
    quote: "The Mango Riot ruined every other smoothie place for me. It's not close.",
    name: "Asha Nair",
    role: "Regular · 3x a week",
    emoji: "🥭",
    bg: "#FF8C42",
  },
  {
    quote: "First shake place where 'thick' actually means thick. Bring a spoon.",
    name: "Daniel Ortiz",
    role: "Gym regular",
    emoji: "🥜",
    bg: "#8C5E58",
  },
  {
    quote: "Ordered the detox one skeptically. Now it's a Tuesday ritual.",
    name: "Priya Menon",
    role: "First-time visitor",
    emoji: "🥒",
    bg: "#C6F135",
  },
  {
    quote: "You can actually taste the difference from the fresh fruit. Worth it.",
    name: "Leo Fischer",
    role: "Neighborhood regular",
    emoji: "🍓",
    bg: "#FF4D6D",
  },
];

const Testimonials = () => (
  <section className="testimonials" id="reviews">
    <div className="container">
      <Reveal>
        <span className="eyebrow">Reviews</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)", marginBottom: 50 }}>
          What regulars keep coming back for.
        </h2>
      </Reveal>
    </div>
    <div className="container">
      <div className="testimonial-track">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.06} direction="right">
            <div className="t-card">
              <p className="t-quote">“{t.quote}”</p>
              <div className="t-person">
                <span className="t-avatar" style={{ background: t.bg }}>
                  {t.emoji}
                </span>
                <div>
                  <div className="t-name">{t.name}</div>
                  <div className="t-role">{t.role}</div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
