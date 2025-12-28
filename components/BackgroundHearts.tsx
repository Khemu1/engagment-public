"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { LaRing } from "./LaRing";

export default function BackgroundHearts() {
  const [items, setItems] = useState<number[]>([]);

  useEffect(() => {
    setItems(Array.from({ length: 20 }, (_, i) => i));
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {items.map((i) => {
        const size = 24 + Math.random() * 32;

        return (
          <motion.div
            key={i}
            className="absolute text-[#ffc1cc]/20 flex flex-col items-center gap-3"
            initial={{
              x: Math.random() * 100 + "vw",
              y: Math.random() * 100 + "vh",
              rotate: Math.random() * 360,
            }}
            animate={{
              rotate: 360,
              y: [null, Math.random() * 100 + "vh"],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Heart size={size} />

            {/* Ring slightly offset for organic feel */}
            <motion.div
              className="opacity-80"
              animate={{ rotate: -360 }}
              transition={{
                duration: 20 + Math.random() * 10,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <LaRing size={size * 0.8} />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
