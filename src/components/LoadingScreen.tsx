"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({
  progress = 0,
  isComplete = false,
}: {
  progress?: number;
  isComplete?: boolean;
}) {
  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505]"
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Minimal Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl tracking-[0.3em] text-white mb-2 uppercase">
              NOIR
            </h1>
            <p className="text-xs tracking-[0.5em] text-gray-400 uppercase">
              Coffee
            </p>
          </motion.div>

          {/* Progress Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-16 flex flex-col items-center"
          >
            <p className="text-xs tracking-widest text-gray-500 uppercase mb-4">
              Loading experience {Math.min(100, Math.round(progress))}%
            </p>
            <div className="w-48 h-[1px] bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: "linear" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
