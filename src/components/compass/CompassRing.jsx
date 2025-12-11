import { motion } from "framer-motion";
import { speakers } from "../../data/content.js";

const orbit = speakers.slice(0, 5);

function CompassRing() {
  return (
    <div className="compass">
      <div className="compass-base">
        <span className="north">N</span>
        <span className="south">S</span>
        <span className="east">E</span>
        <span className="west">W</span>
      </div>
      <div className="orbit">
        {orbit.map((speaker, idx) => (
          <motion.div
            key={speaker.name}
            className={`orbit-item orbit-${idx}`}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.08 }}
          >
            <img src={speaker.avatar} alt={speaker.name} />
            <p>{speaker.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default CompassRing;

