"use client";

import Image from "next/image";

export default function VideoSection() {
  return (
    <div className="relative w-full max-w-3xl mx-auto mb-20">
      <div className="relative w-full aspect-[599.06/336.97]">
        {/* Frame */}
        <Image
          src="/floral_border.svg"
          alt="Frame"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="rounded-2xl pointer-events-none z-10"
          style={{ mixBlendMode: "multiply" }}
        />

        {/* GIF inside - centered at 90% width */}
        <div className="absolute inset-0 flex items-center justify-center z-0">
          <div className="w-[90%] aspect-[599.06/336.97] rounded-xl overflow-hidden">
            <img
              src="/video-gif.gif"
              alt="Engagement animation"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
