import Reveal from "./Reveal.jsx";

const steps = [
  {
    num: "01",
    title: "Pick your fruit",
    desc: "Whole fruit, cut and frozen the same day it arrives — never syrup, never concentrate.",
  },
  {
    num: "02",
    title: "Blend to order",
    desc: "Every cup is blended fresh when you order it, never pre-mixed or held in a fridge.",
  },
  {
    num: "03",
    title: "Pour thick",
    desc: "We blend for texture first. If it pours like juice, it goes back in the blender.",
  },
  {
    num: "04",
    title: "Sip & repeat",
    desc: "Grab a spoon for the thick ones. Most people are back within the week.",
  },
];

const HowItWorks = () => (
  <section className="how" id="how">
    <div className="container">
      <div className="how-head">
        <Reveal>
          <span className="eyebrow" style={{ color: "var(--lime)" }}>
            The process
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2>Four steps between the fruit stand and your cup.</h2>
        </Reveal>
      </div>
      <div className="how-grid">
        {steps.map((s, i) => (
          <Reveal key={s.num} delay={i * 0.08}>
            <div className="how-step">
              <span className="num">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
