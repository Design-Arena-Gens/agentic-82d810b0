"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import ParrotNarration from "./components/ParrotNarration";
import SceneAccents from "./components/SceneAccents";

const ParrotScene = dynamic(() => import("./components/ParrotScene"), {
  ssr: false,
  loading: () => (
    <div className="loading-placeholder">
      <div className="loading-glow" />
      <span className="loading-text">Booting sarcasm engine…</span>
    </div>
  )
});

export default function Page() {
  return (
    <motion.main
      className="page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <SceneAccents />
      <div className="stage">
        <div className="stage__media">
          <ParrotScene />
        </div>
        <div className="stage__narration">
          <ParrotNarration />
        </div>
      </div>
      <motion.footer
        className="credit"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 0.85, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8, ease: "easeOut" }}
      >
        Filmed live in the Luxe Loft. Viewer discretion advised: Parrot knows your secrets.
      </motion.footer>
    </motion.main>
  );
}
