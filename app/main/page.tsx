"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

import BackgroundHearts from "@/components/BackgroundHearts";
import CoupleSection from "@/components/CoupleSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import InvitationDetails from "@/components/InvitationDetails";
import MessagesSection from "@/components/MessagesSection/MessagesSection";
import VideoSection from "@/components/VideoSection";
import EnvelopeIntro from "@/components/EnvelopeIntro";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const titleOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.1], [1, 0.8]);
  const isTitleInView = useInView(titleRef, { once: true, amount: 0.5 });

  return (
    <>
      {/* Main content with fade-in animation */}
      <div
        ref={containerRef}
        className="relative min-h-screen overflow-x-hidden "
        style={{
          // Prevent scroll when envelope is showing
          overflow: "auto",
          height: "auto",
        }}
      >
        <BackgroundHearts />

        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12 md:p-8">
          <HeroSection
            ref={titleRef}
            style={{ opacity: titleOpacity, scale: titleScale }}
            isTitleInView={isTitleInView}
          />

          <VideoSection />
          <CoupleSection />
          <InvitationDetails />
          <MessagesSection />
          <Footer />
        </div>
      </div>
    </>
  );
}
