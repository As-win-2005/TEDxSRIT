import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { speakers as seed } from "../data/content.js";

const variants = {
  enter: { opacity: 0, x: 30 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -30 },
};

function SpeakersCarousel() {
  const [index, setIndex] = useState(0);
  const [speakers, setSpeakers] = useState(seed);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((prev) => (prev + 1) % speakers.length),
      4000
    );
    return () => clearInterval(id);
  }, [speakers.length]);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/speakers");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length) setSpeakers(data);
        }
      } catch (err) {
        console.warn("Using fallback speakers", err);
      }
    }
    load();
  }, []);

  const active = speakers[index % speakers.length];

  return (
    <section className="speakers">
      <div className="section-header">
        <h3>Featured Voices</h3>
        <div className="dots">
          {speakers.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              className={i === index ? "active" : ""}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
      <div className="carousel">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.name}
            className="card"
            initial="enter"
            animate="center"
            exit="exit"
            variants={variants}
            transition={{ duration: 0.4 }}
          >
            <img src={active.avatar} alt={active.name} className="avatar" />
            <div>
              <p className="eyebrow">{active.title}</p>
              <h4>{active.name}</h4>
              <p className="muted">{active.topic}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default SpeakersCarousel;

