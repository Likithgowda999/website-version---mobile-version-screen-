import "./Hero.css";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="overlay">
        <h1>Insights & Resources</h1>

        <p>
          Stay informed with our latest blogs, case studies,and use cases.
        </p>
      </div>
    </motion.section>
  );
}