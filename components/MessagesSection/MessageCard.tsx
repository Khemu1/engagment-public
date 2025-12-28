"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { AppMessage } from "@/lib/supabase";

interface MessageCardProps {
  message: AppMessage;
  onLike: (id: string) => void;
  formatDate: (date: Date) => string;
}

export default function MessageCard({
  message,
  onLike,
  formatDate,
}: MessageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white/80 rounded-2xl p-4 md:p-6 shadow-lg"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-linear-to-br from-[#ff6b9d] to-[#7a8450] flex items-center justify-center text-white font-caveat text-xl">
            {message.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h4 className="font-caveat text-2xl font-bold text-[#7a8450]">
              {message.name}
            </h4>
            <p className="font-caveat text-sm text-[#7a8450]/60">
              {formatDate(message.timestamp)}
            </p>
          </div>
        </div>
        <button
          onClick={() => onLike(message.id)}
          className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 hover:bg-white transition-colors"
        >
          <Heart
            className={`w-5 h-5 ${
              message.likes > 0
                ? "text-[#ff6b9d] fill-current"
                : "text-[#7a8450]"
            }`}
          />
          <span className="font-caveat text-lg">{message.likes}</span>
        </button>
      </div>

      {message.message && (
        <p className="font-caveat text-xl text-[#7a8450] mb-4">
          {message.message}
        </p>
      )}

      {message.drawing && (
        <div className="mt-4">
          <div className="inline-block p-2 bg-linear-to-r from-[#ff6b9d]/10 to-[#7a8450]/10 rounded-lg">
            <img
              src={message.drawing}
              alt="Drawing"
              className="max-w-full h-auto max-h-40 rounded-lg"
            />
          </div>
          <p className="font-caveat text-sm text-[#7a8450]/60 mt-2">
            🎨 Sent a drawing
          </p>
        </div>
      )}
    </motion.div>
  );
}
