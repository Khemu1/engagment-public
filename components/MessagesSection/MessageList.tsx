"use client";

import { motion } from "framer-motion";
import { Heart, Loader2 } from "lucide-react";
import type { AppMessage } from "@/lib/supabase";
import MessageCard from "./MessageCard";

interface MessageListProps {
  messages: AppMessage[];
  onLike: (id: string) => void;
  isLoading?: boolean;
}

export default function MessageList({
  messages,
  onLike,
  isLoading,
}: MessageListProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-12 h-12 text-[#ff6b9d] animate-spin" />
      </div>
    );
  }

  return (
    <div className="border-t border-[#ffc1cc] pt-8">
      <h3 className="font-lucy text-3xl text-center mb-6 text-[#7a8450]">
        Love Messages
      </h3>

      <div className="space-y-4 max-h-96 overflow-y-auto p-2">
        {messages.map((msg) => (
          <MessageCard
            key={msg.id}
            message={msg}
            onLike={onLike}
            formatDate={formatDate}
          />
        ))}

        {messages.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-[#ffc1cc] mx-auto mb-4" />
            <p className="font-caveat text-2xl text-[#7a8450]/60">
              No messages yet. Be the first to send your wishes!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
