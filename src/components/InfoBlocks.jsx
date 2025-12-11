import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function InfoBlocks() {
  return (
    <section className="info">
      <motion.div
        className="info-block"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <h3>
          What is <span className="accent">TEDx</span>FLAME University
        </h3>
        <p className="muted">
          TEDxFLAME University is an independently organized TED event that
          brings diverse voices together to share imaginative ideas and
          inspiring stories. Join us to explore new perspectives and connect
          with like-minded changemakers.
        </p>
        <Link to="/about" className="button solid">
          About TEDx
        </Link>
      </motion.div>

      <motion.div
        className="info-block alt"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <h4>Shantiniketan</h4>
        <p className="muted">
          Nestled amid lush greenery of FLAME University, our campus encourages
          contemplation, creativity, and connection. 70 acres of vivid space
          dedicated to learning.
        </p>
        <Link to="/contact" className="button ghost">
          Get Directions
        </Link>
      </motion.div>
    </section>
  );
}

export default InfoBlocks;

