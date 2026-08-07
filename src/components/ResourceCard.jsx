import { motion } from "framer-motion";
import "./Resources.css";

export default function ResourceCard({ title, text, icon }) {
  return (
    <motion.div
      className="card"
      whileHover={{
        scale:1.05
      }}
    >
      <div className="icon">{icon}</div>

      <h3>{title}</h3>

      <p>{text}</p>

      <button>View All →</button>
    </motion.div>
  );
}