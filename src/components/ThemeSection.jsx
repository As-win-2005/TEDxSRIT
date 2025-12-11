import { motion } from "framer-motion";
import CompassRing from "./compass/CompassRing.jsx";
import { theme } from "../data/content.js";

function ThemeSection() {
  return (
    <section className="theme">
      <div className="theme-copy">
        <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}>
          {theme.heading}
        </motion.h2>
        <p className="eyebrow">{theme.subheading}</p>
        {theme.description.map((para, idx) => (
          <motion.p
            key={idx}
            className="muted"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx }}
          >
            {para}
          </motion.p>
        ))}
      </div>
      <CompassRing />
    </section>
  );
}

export default ThemeSection;

