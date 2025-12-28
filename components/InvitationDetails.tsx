"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
} as const;



export default function InvitationDetails() {
  return (
    <motion.div
      className="w-full max-w-2xl mx-auto"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-white/20">
        <motion.div variants={item} className="text-center mb-10">
          <h3 className="font-caveat text-3xl md:text-4xl mb-4 text-[#7a8450]">
            You're Invited!
          </h3>
          <div className="h-1 w-24 bg-linear-to-r from-[#ff6b9d] to-[#7a8450] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <motion.div variants={item} className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-[#ff6b9d]/10 to-[#7a8450]/10 mb-4">
              <Calendar className="w-8 h-8 text-[#7a8450]" />
            </div>
            <h4 className="font-caveat text-2xl font-bold text-[#7a8450]">
              Date
            </h4>
            <p className="text-2xl md:text-3xl font-bold text-[#ff6b9d] font-caveat">
              October 10, 2026
            </p>
          </motion.div>

          <motion.div variants={item} className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-[#ff6b9d]/10 to-[#7a8450]/10 mb-4">
              <Clock className="w-8 h-8 text-[#7a8450]" />
            </div>
            <h4 className="font-caveat text-2xl font-bold text-[#7a8450]">
              Time
            </h4>
            <p className="text-2xl md:text-3xl font-semibold text-[#ff6b9d] font-caveat">
              7 o'clock in the evening
            </p>
          </motion.div>

          <motion.div
            variants={item}
            className="text-center space-y-4 md:col-span-2"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-[#ff6b9d]/10 to-[#7a8450]/10 mb-4">
              <MapPin className="w-8 h-8 text-[#7a8450]" />
            </div>
            <h4 className="font-caveat text-2xl font-bold text-[#7a8450]">
              Location
            </h4>
            <p className="text-2xl md:text-3xl font-bold text-[#ff6b9d] font-caveat">
              At Home
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
