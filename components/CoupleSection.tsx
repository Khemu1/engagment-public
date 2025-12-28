"use client";

import { motion, TargetAndTransition } from "framer-motion";
import Image from "next/image";
import { Heart } from "lucide-react";

const floatAnimation: TargetAndTransition = {
  y: [0, -10, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  },
};

export default function CoupleSection() {
  return (
    <motion.div
      className="flex flex-col items-center gap-8 mb-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8 }}
    >
      <div className="relative w-64 h-64 md:w-80 md:h-80">
        <div className="absolute -inset-4 bg-linear-to-br from-[#ff6b9d]  to-[#7a8450] rounded-full opacity-10 blur-lg" />
        <div className="relative w-full h-full  overflow-hidden rounded-md border-4 border-white shadow-2xl">
          <Image
            src="/Hello-kitty.jpg"
            alt="Hello Kitty"
            fill
            priority
            sizes="(max-width: 768px) 256px, 320px"
            className="object-cover mix-blend-multiply "
          />
        </div>
        <motion.div
          animate={floatAnimation}
          className="absolute -top-2 -right-2 text-[#ff6b9d]"
        >
          <Heart className="w-8 h-8 fill-current" />
        </motion.div>
      </div>

      <motion.h2
        initial={{ scale: 0.8 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 200 }}
        className="font-caveat text-5xl md:text-7xl font-bold bg-linear-to-r from-[#7a8450] to-[#ff6b9d] bg-clip-text text-transparent"
      >
        Ali & Fatma
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-caveat text-2xl md:text-3xl text-[#7a8450]/80"
      >
        Together Forever
      </motion.p>
    </motion.div>
  );
}
