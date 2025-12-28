"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="mt-8 text-center text-[#7a8450]/60"
    >
      <p className="font-caveat text-xl">
        We can't wait to celebrate with you!
      </p>
      <p className="mt-2 text-2xl font-bold font-caveat">#AliAndFatma2026</p>
      <div className="flex items-center justify-center gap-4 mt-6">
        <Heart className="w-6 h-6 text-[#ff6b9d] fill-current" />
        <Heart className="w-6 h-6 text-[#ff6b9d] fill-current" />
        <Heart className="w-6 h-6 text-[#ff6b9d] fill-current" />
      </div>
    </motion.div>
  );
}
