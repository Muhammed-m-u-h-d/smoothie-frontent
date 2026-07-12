import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal.jsx";

const orbitFruits = [
  { emoji: "🍓", radius: 190, angle: 0, size: "2.4rem" },
  { emoji: "🥭", radius: 150, angle: 70, size: "2rem" },
  { emoji: "🫐", radius: 210, angle: 150, size: "1.7rem" },
  { emoji: "🍍", radius: 170, angle: 230, size: "2.2rem" },
  { emoji: "🥝", radius: 140, angle: 300, size: "1.8rem" },
];

const Hero = () => {
  const glassRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: glassRef,
    offset: ["start end", "end start"],
  });
  const fillHeight = useTransform(scrollYProgress, [0, 0.6], ["12%", "78%"]);
  const wobble = useTransform(scrollYProgress, [0, 1], [0, 14]);

  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div>
          <Reveal>
            <span className="eyebrow">Small-batch smoothie & shake bar</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="hero-title">
              Blend your <em>best</em> self, one cup at a time.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="hero-sub">
              Real fruit, real ice, zero syrups. PULP hand-blends every shake
              to order — thick enough to earn the spoon that comes with it.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="hero-ctas">
              <a href="#menu" className="btn">
                See the menu
              </a>
              <a href="#how" className="btn btn-outline">
                How we blend
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <div className="hero-stats">
              <div className="hero-stat">
                <b>18</b>
                <span>Fresh flavors</span>
              </div>
              <div className="hero-stat">
                <b>4.9</b>
                <span>Average rating</span>
              </div>
              <div className="hero-stat">
                <b>90s</b>
                <span>Blend to cup</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="glass-wrap" ref={glassRef}>
          <div className="orbit">
            {orbitFruits.map((f, i) => (
              <motion.span
                key={i}
                className="orbit-item"
                style={{
                  fontSize: f.size,
                  x: Math.cos((f.angle * Math.PI) / 180) * f.radius,
                  y: Math.sin((f.angle * Math.PI) / 180) * f.radius,
                }}
                animate={{ y: [0, -14, 0] }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                }}
              >
                {f.emoji}
              </motion.span>
            ))}
          </div>

          <svg viewBox="0 0 220 300" width="220" height="300">
            <defs>
              <clipPath id="glassClip">
                <path d="M40 20 H180 L165 270 C163 285 150 292 132 292 H88 C70 292 57 285 55 270 Z" />
              </clipPath>
              <linearGradient id="smoothieFill" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#FF4D6D" />
                <stop offset="100%" stopColor="#FF8C42" />
              </linearGradient>
            </defs>

            <g clipPath="url(#glassClip)">
              <rect x="0" y="0" width="220" height="300" fill="#fffaf1" />
              <motion.rect
                x="0"
                width="220"
                height="300"
                fill="url(#smoothieFill)"
                style={{ y: useTransform(fillHeight, (h) => `calc(100% - ${h})`) }}
              />
            </g>

            <path
              d="M40 20 H180 L165 270 C163 285 150 292 132 292 H88 C70 292 57 285 55 270 Z"
              fill="none"
              stroke="#150A1C"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <rect x="30" y="10" width="160" height="16" rx="8" fill="#150A1C" />
            <motion.line
              x1="150"
              y1="0"
              x2="150"
              y2="70"
              stroke="#150A1C"
              strokeWidth="5"
              strokeLinecap="round"
              style={{ rotate: wobble, originX: "150px", originY: "0px" }}
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
