import { motion } from "framer-motion";
import Countdown from "./countdown/Countdown.jsx";

function Hero({ eventDate }) {
  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          TEDxSRIT 2026: Event Countdown…
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          January 10, 2026
        </motion.h1>
        <motion.p
          className="quote"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          “Celebrating the audacity of dreams, because the world is built by
          those who believe in theirs.”
        </motion.p>
        <Countdown eventDate={eventDate} />
      </div>
    </section>
  );
}

export default Hero;

