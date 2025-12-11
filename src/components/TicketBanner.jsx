import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function TicketBanner() {
  return (
    <motion.section
      className="ticket-banner"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <p className="eyebrow">TEDxFLAME University</p>
        <h3>The Calling • Compass</h3>
        <p className="muted">January 10, 2026 • 2:00 p.m.</p>
      </div>
      <div className="banner-actions">
        <Link to="/tickets" className="button solid">
          Buy Your Pass
        </Link>
        <Link to="/tickets" className="button ghost">
          Ticket Form
        </Link>
      </div>
    </motion.section>
  );
}

export default TicketBanner;

