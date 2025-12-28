"use client";

import { motion, Variants } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { LucideLabTieBowRibbon } from "./LucideLabTieBowRibbon";

export default function EnvelopeIntro() {
  const [isOpen, setIsOpen] = useState(false);
  const [ribbonRemoved, setRibbonRemoved] = useState(false);
  const [flapOpened, setFlapOpened] = useState(false);

  const router = useRouter();

  /* ================= VARIANTS ================= */

  const flapVariants: Variants = {
    closed: {
      rotateX: 0,
      zIndex: 30,
      transition: { duration: 0.4 },
    },
    open: {
      rotateX: 180,
      zIndex: 5,
      transition: {
        rotateX: { duration: 0.4, ease: "easeInOut" },
        zIndex: { delay: 0.35 },
      },
    },
  };

  const letterVariants: Variants = {
    closed: {
      y: 10,
      scale: 0.85,
      transition: { duration: 0.4, ease: "easeInOut" },
    },
    open: {
      y: -50,
      scale: 1,
      transition: { duration: 0.9, ease: "easeInOut" },
    },
  };

  const bowRibbonVariants: Variants = {
    closed: {
      opacity: 1,
      y: 0,
      zIndex: 35,
      transition: { duration: 0.3 },
    },
    open: {
      opacity: 0,
      y: -20,
      zIndex: 35,
      transition: { duration: 0.3 },
    },
  };

  /* ================= HANDLER ================= */

  const handleEnvelopeClick = () => {
    if (isOpen) return;

    setIsOpen(true);

    // 1️⃣ Remove ribbon
    setRibbonRemoved(true);

    // 2️⃣ Open flap AFTER ribbon
    setTimeout(() => {
      setFlapOpened(true);
    }, 500);

    // 3️⃣ Navigate AFTER everything
    setTimeout(() => {
      router.push("/main");
    }, 2000);
  };

  /* ================= JSX ================= */

  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-linear-to-b from-pink-50 to-rose-100">
      <motion.div
        className="relative w-70 h-45 cursor-pointer"
        onClick={handleEnvelopeClick}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* LETTER */}
        <motion.div
          className="absolute left-[5%] right-[5%] h-36 bg-white rounded-lg shadow-lg overflow-hidden"
          style={{
            top: "calc(50% - 72px)",
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
            zIndex: 20,
          }}
          variants={letterVariants}
          initial={false}
          animate={flapOpened ? "open" : "closed"}
        >
          <div className="relative w-full h-full">
            <Image
              src="/Topo.jpg"
              alt="Hello Kitty"
              fill
              priority
              sizes="(max-width: 768px) 256px, 320px"
              className="object-contain p-2"
            />
            <div className="absolute inset-0 border-2 border-pink-100 rounded-lg pointer-events-none" />
          </div>
        </motion.div>

        {/* POCKET */}
        <div
          className="absolute inset-0 z-20"
          style={{
            borderLeft: "140px solid #A8C686",
            borderRight: "140px solid #A8C686",
            borderBottom: "90px solid #7A8450",
            borderTop: "90px solid transparent",
            borderBottomLeftRadius: "6px",
            borderBottomRightRadius: "6px",
          }}
        />

        {/* FLAP */}
        <motion.div
          className="absolute top-0 left-0 w-full h-1/2"
          variants={flapVariants}
          initial="closed"
          animate={flapOpened ? "open" : "closed"}
          style={{
            borderLeft: "140px solid transparent",
            borderRight: "140px solid transparent",
            borderBottom: "82px solid transparent",
            borderTop: "98px solid #7A8450",
            transformOrigin: "top center",
            transformStyle: "preserve-3d",
          }}
        />

        {/* RIBBON */}
        <motion.div
          className="absolute top-16.25 left-1/2 -translate-x-1/2 z-40"
          variants={bowRibbonVariants}
          initial="closed"
          animate={ribbonRemoved ? "open" : "closed"}
        >
          <LucideLabTieBowRibbon className="w-12 h-12 bg-pink-50 rounded-full text-rose-200 p-1 drop-shadow-lg" />
        </motion.div>
      </motion.div>

      {/* INSTRUCTION */}
      {!isOpen && (
        <motion.div
          className="absolute bottom-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-[#A8C686] font-bold px-4 py-2 rounded-full bg-white/30 backdrop-blur-md shadow-inner font-caveat text-2xl md:text-4xl">
            Click the envelope to open
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
