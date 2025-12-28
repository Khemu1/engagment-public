"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Heart, Type, Palette } from "lucide-react";
import DrawingCanvas from "./DrawingCanvas";
import type { NewMessage } from "@/lib/supabase";

interface MessageFormProps {
  onSubmit: (message: NewMessage) => void;
}

export default function MessageForm({ onSubmit }: MessageFormProps) {
  const [activeTab, setActiveTab] = useState<"write" | "draw">("write");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [canvasData, setCanvasData] = useState("");

  const handleSubmit = () => {
    if (
      (!name.trim() && !message.trim()) ||
      (activeTab === "draw" && !canvasData)
    )
      return;

    const newMessage: NewMessage = {
      name: name.trim() || "Anonymous",
      message: message.trim(),
      drawing: activeTab === "draw" ? canvasData : undefined,
      likes: 0,
    };

    onSubmit(newMessage);

    setName("");
    setMessage("");
    setCanvasData("");
  };

  return (
    <div className="mb-8">
      <div className="flex gap-4 mb-8 *:px-2">
        <button
          onClick={() => setActiveTab("write")}
          className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-xl font-caveat text-xl transition-all ${
            activeTab === "write"
              ? "bg-linear-to-r from-[#ff6b9d] to-[#7a8450] text-white shadow-lg"
              : "bg-white/50 text-[#7a8450] hover:bg-white/80"
          }`}
        >
          <Type className="w-6 h-6" />
          Write Message
        </button>
        <button
          onClick={() => setActiveTab("draw")}
          className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-xl font-caveat text-xl transition-all ${
            activeTab === "draw"
              ? "bg-linear-to-r from-[#ff6b9d] to-[#7a8450] text-white shadow-lg"
              : "bg-white/50 text-[#7a8450] hover:bg-white/80"
          }`}
        >
          <Palette className="w-6 h-6" />
          Draw Something
        </button>
      </div>

      <div className="mb-4">
        <label className="block font-caveat text-xl text-[#7a8450] mb-2">
          Your Name (Optional)
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name..."
          className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#ffc1cc] focus:border-[#ff6b9d] focus:outline-none focus:ring-2 focus:ring-[#ff6b9d]/30 font-caveat text-lg"
        />
      </div>

      {activeTab === "write" ? (
        <div className="mb-6">
          <label className="block font-caveat text-xl text-[#7a8450] mb-2">
            Your Message
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your loving message here..."
            rows={4}
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#ffc1cc] focus:border-[#ff6b9d] focus:outline-none focus:ring-2 focus:ring-[#ff6b9d]/30 font-caveat text-lg resize-none"
          />
          <div className="flex justify-end mt-2">
            <span className="font-caveat text-[#7a8450]/60">
              {message.length}/500
            </span>
          </div>
        </div>
      ) : (
        <DrawingCanvas onCanvasChange={setCanvasData} />
      )}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSubmit}
        disabled={
          (!name.trim() && !message.trim() && activeTab === "write") ||
          (activeTab === "draw" && !canvasData)
        }
        className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-linear-to-r from-[#ff6b9d] to-[#7a8450] text-white font-caveat text-2xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Send className="w-6 h-6" />
        Send Your Wish
        <Heart className="w-6 h-6 fill-current" />
      </motion.button>
    </div>
  );
}
