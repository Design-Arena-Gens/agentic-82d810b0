import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";

const sarcasticLines = [
  "Oh wow, you finally found the fruit bowl. Should we alert the press?",
  "Breaking news: Human leaves cracker crumbs again. I repeat, again.",
  "Is that your outfit or did the laundry revolt and lose?",
  "You call that music? My wing flaps have better rhythm.",
  "Plot twist: I did the chores. Just kidding, obviously not.",
  "Reminder: You promised to buy premium seeds. The budget bag is unacceptable.",
  "Heads up! Family group chat wants pictures. I suggested your good side. Still waiting.",
  "Dramatic pause… are we exercising today or just jogging our excuses?"
];

const motionVariants = {
  lineInitial: { opacity: 0, y: 24, rotateX: -20 },
  lineAnimate: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.6, ease: [0.25, 0.9, 0.3, 1.05] }
  },
  lineExit: {
    opacity: 0,
    y: -24,
    rotateX: 20,
    transition: { duration: 0.45, ease: [0.4, 0.15, 0.3, 1] }
  },
  word: {
    hidden: { opacity: 0, y: 12 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, delay: index * 0.035 }
    })
  }
};

const subtitles = [
  "Cinematic Close-Up",
  "Feather-Cam Active",
  "Live Roast Feed",
  "Sarcasm Channel 4K"
];

export default function ParrotNarration() {
  const [lineIndex, setLineIndex] = useState(0);
  const [subtitleIndex, setSubtitleIndex] = useState(0);

  useEffect(() => {
    const lineTimer = setInterval(() => {
      setLineIndex((prev) => (prev + 1) % sarcasticLines.length);
    }, 5200);
    const subtitleTimer = setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % subtitles.length);
    }, 7000);
    return () => {
      clearInterval(lineTimer);
      clearInterval(subtitleTimer);
    };
  }, []);

  const activeLine = useMemo(() => sarcasticLines[lineIndex], [lineIndex]);

  return (
    <div className="narration">
      <motion.div
        key={subtitleIndex}
        className="narration__subtitle"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 0.72, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {subtitles[subtitleIndex]}
      </motion.div>

      <div className="narration__line-wrapper">
        <AnimatePresence mode="wait">
          <motion.div
            key={lineIndex}
            className="narration__line"
            initial="lineInitial"
            animate="lineAnimate"
            exit="lineExit"
            variants={motionVariants}
          >
            {activeLine.split(" ").map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                className={clsx("narration__word", {
                  "narration__word--accent": index % 7 === 0
                })}
                variants={motionVariants.word}
                initial="hidden"
                animate="visible"
                custom={index}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <motion.div
        className="narration__caption"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.4, ease: "easeOut" }}
      >
        Studio mic picks up every dramatic pause. Volume recommended.
      </motion.div>
    </div>
  );
}
