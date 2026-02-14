import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NetflixLoader = ({ onLoadComplete }: { onLoadComplete: () => void }) => {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
      setTimeout(onLoadComplete, 500);
    }, 2500);

    return () => clearTimeout(timer);
  }, [onLoadComplete]);

  return (
    <AnimatePresence>
      {showLoader && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <motion.h1
              className="font-display text-6xl md:text-8xl text-primary tracking-wider"
              animate={{
                textShadow: [
                  "0 0 20px hsl(0 85% 50% / 0.3)",
                  "0 0 40px hsl(0 85% 50% / 0.6)",
                  "0 0 20px hsl(0 85% 50% / 0.3)",
                ],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              THARNEESH
            </motion.h1>
            <motion.div
              className="mt-6 h-1 bg-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: 200 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NetflixLoader;
