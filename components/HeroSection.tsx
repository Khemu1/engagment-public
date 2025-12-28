"use client";

import { motion, MotionStyle, TargetAndTransition } from "framer-motion";
import { Sparkles } from "lucide-react";
import { forwardRef } from "react";
import { LucideLabTieBowRibbon } from "./LucideLabTieBowRibbon";

const floatAnimation: TargetAndTransition = {
  y: [0, -10, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  },
} as const;

interface HeroSectionProps {
  style: MotionStyle;
  isTitleInView: boolean;
}

const HeroSection = forwardRef<HTMLDivElement, HeroSectionProps>(
  ({ style, isTitleInView }, ref) => {
    return (
      <motion.div
        ref={ref}
        className="text-center mb-12 md:mb-20 sticky top-8 z-20"
        style={style}
        initial={{ opacity: 0, y: -40 }}
        animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <motion.div animate={floatAnimation} className="inline-block mb-4">
          <LucideLabTieBowRibbon className="text-[#ff6b9d] w-15 h-15" />
        </motion.div>
        <h1 className="font-lucy text-6xl md:text-8xl lg:text-9xl leading-tight  bg-[#ff6b9d] bg-clip-text text-transparent">
          Engagement Party
        </h1>
      </motion.div>
    );
  }
);

HeroSection.displayName = "HeroSection";
export default HeroSection;
