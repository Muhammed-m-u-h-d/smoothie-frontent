import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal.jsx";

const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);

  return (
    <section className="about" id="about" ref={ref}>
      <div className="container about-inner">
        <motion.div className="about-visual" style={{ y, rotate }}>
          🍇
        </motion.div>
        <div>
          <Reveal>
            <span className="eyebrow" style={{ color: "var(--lime)" }}>
              Our story
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2>Started in a dorm blender. Still refuses to cut corners.</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p>
              PULP began with one overworked blender and a rule that stuck:
              nothing goes in the cup that didn't come from actual fruit.
              No powders standing in for flavor, no syrup standing in for
              sugar.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <ul className="about-list">
              <li>Fruit sourced and cut fresh within 24 hours</li>
              <li>Every shake blended after you order, not before</li>
              <li>Compostable cups, straws, and spoons — every time</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
