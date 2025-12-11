import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function timeParts(target) {
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

const cellMotion = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

function Countdown({ eventDate }) {
  const target = new Date(eventDate).getTime();
  const [parts, setParts] = useState(timeParts(target));

  useEffect(() => {
    const id = setInterval(() => setParts(timeParts(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const cells = [
    { label: "Days", value: parts.days },
    { label: "Hours", value: parts.hours },
    { label: "Minutes", value: parts.minutes },
    { label: "Seconds", value: parts.seconds },
  ];

  return (
    <div className="countdown">
      {cells.map((cell) => (
        <div className="countdown-cell" key={cell.label}>
          <AnimatePresence mode="popLayout">
            <motion.span key={cell.value} {...cellMotion} transition={{ duration: 0.25 }}>
              {String(cell.value).padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
          <small>{cell.label}</small>
        </div>
      ))}
    </div>
  );
}

export default Countdown;

