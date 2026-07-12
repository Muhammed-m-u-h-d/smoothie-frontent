import { motion, useScroll, useSpring, useTransform } from "framer-motion";

// A spinning blender-blade icon whose rotation is driven directly by
// how far the visitor has scrolled — the page literally "blends" as you go.
const BlendProgress = () => {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 20 });
  const rotate = useTransform(smooth, [0, 1], [0, 1080]);
  const ringLength = useTransform(smooth, [0, 1], [0, 175.9]);

  return (
    <div className="blend-progress" aria-hidden="true">
      <svg viewBox="0 0 60 60">
        <circle
          cx="30"
          cy="30"
          r="28"
          fill="none"
          stroke="rgba(251,246,236,0.18)"
          strokeWidth="2"
        />
        <motion.circle
          cx="30"
          cy="30"
          r="28"
          fill="none"
          stroke="#C6F135"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="175.9"
          style={{ strokeDashoffset: useTransform(ringLength, (v) => 175.9 - v) }}
          transform="rotate(-90 30 30)"
        />
      </svg>
      <motion.svg
        viewBox="0 0 24 24"
        style={{ rotate, position: "absolute" }}
        width="26"
        height="26"
      >
        <path
          d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z"
          fill="#FBF6EC"
        />
      </motion.svg>
    </div>
  );
};

export default BlendProgress;
