import { motion } from "framer-motion";

const gradiantVariants = {
  initial: { opacity: 0, scale: 0.92 },
  animate: {
    opacity: 0.65,
    scale: 1,
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function SceneAccents() {
  return (
    <div className="scene-accents" aria-hidden>
      <motion.div
        className="scene-accents__orb scene-accents__orb--left"
        variants={gradiantVariants}
        initial="initial"
        animate="animate"
      />
      <motion.div
        className="scene-accents__orb scene-accents__orb--right"
        variants={gradiantVariants}
        initial="initial"
        animate="animate"
        transition={{ delay: 0.15, duration: 1.4 }}
      />
      <div className="scene-accents__grain" />
    </div>
  );
}
