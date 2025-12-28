"use client";

import { motion } from "framer-motion";
import { MessageCircle, Heart, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import MessageForm from "./MessageForm";
import MessageList from "./MessageList";
import {
  type DatabaseMessage,
  type AppMessage,
  type NewMessage,
  transformDatabaseMessage,
  getSupabaseClient,
} from "@/lib/supabase";

export default function MessagesSection() {
  const [messages, setMessages] = useState<AppMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [supabase, setSupabase] = useState<any>(null);

  // Initialize Supabase client
  useEffect(() => {
    try {
      const client = getSupabaseClient();
      setSupabase(client);
    } catch (err) {
      console.error("Failed to initialize Supabase client:", err);
      setError("Failed to initialize messaging system");
      setIsLoading(false);
    }
  }, []);

  // Fetch messages from Supabase
  useEffect(() => {
    if (!supabase) return;

    fetchMessages();

    // Set up real-time subscription
    const channel = supabase
      .channel("messages")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages" },
        (payload: any) => {
          const newMessage = transformDatabaseMessage(
            payload.new as DatabaseMessage
          );
          setMessages((prev) => [newMessage, ...prev]);
        }
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "messages" },
        (payload: any) => {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === payload.new.id
                ? transformDatabaseMessage(payload.new as DatabaseMessage)
                : msg
            )
          );
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase]);

  const fetchMessages = async () => {
    if (!supabase) return;

    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      const transformedMessages = data.map(transformDatabaseMessage);
      setMessages(transformedMessages);
    } catch (err) {
      console.error("Error fetching messages:", err);
      setError("Failed to load messages");
      // Fallback to local storage
      const localMessages = localStorage.getItem("engagement-messages");
      if (localMessages) {
        try {
          const parsed = JSON.parse(localMessages);
          // Convert stored strings back to Date objects
          const messagesWithDates = parsed.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp),
          }));
          setMessages(messagesWithDates);
        } catch (e) {
          console.error("Error parsing local storage:", e);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitMessage = async (newMessage: NewMessage) => {
    if (!supabase) {
      // fallback to localStorage
      const message: AppMessage = {
        id: Date.now().toString(),
        name: newMessage.name,
        message: newMessage.message,
        drawing: newMessage.drawing,
        likes: newMessage.likes || 0,
        timestamp: new Date(),
      };

      const localMessages = JSON.parse(
        localStorage.getItem("engagement-messages") || "[]"
      );
      localStorage.setItem(
        "engagement-messages",
        JSON.stringify([message, ...localMessages.slice(0, 49)])
      );

      setMessages((prev) => [message, ...prev]); // ✅ add message immediately
      return;
    }

    try {
      // If drawing is large, compress it
      let drawing = newMessage.drawing;
      if (drawing && drawing.length > 500000) {
        drawing = await compressImage(drawing);
      }

      const { data, error } = await supabase
        .from("messages")
        .insert([
          {
            name: newMessage.name,
            message: newMessage.message,
            drawing: drawing,
            likes: newMessage.likes || 0,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      const transformedMessage = transformDatabaseMessage(data);

      // ✅ Immediately update state to refresh list
      setMessages((prev) => [transformedMessage, ...prev]);

      // Also save to local storage as backup
      const localMessages = JSON.parse(
        localStorage.getItem("engagement-messages") || "[]"
      );
      localStorage.setItem(
        "engagement-messages",
        JSON.stringify([transformedMessage, ...localMessages.slice(0, 49)])
      );
    } catch (err) {
      console.error("Error saving message:", err);

      // fallback to localStorage
      const message: AppMessage = {
        id: Date.now().toString(),
        name: newMessage.name,
        message: newMessage.message,
        drawing: newMessage.drawing,
        likes: newMessage.likes || 0,
        timestamp: new Date(),
      };

      setMessages((prev) => [message, ...prev]);
      const localMessages = JSON.parse(
        localStorage.getItem("engagement-messages") || "[]"
      );
      localStorage.setItem(
        "engagement-messages",
        JSON.stringify([message, ...localMessages.slice(0, 49)])
      );
    }
  };

  const handleLikeMessage = async (id: string) => {
    if (!supabase) return;

    try {
      const message = messages.find((m) => m.id === id);
      if (!message) return;

      const { error } = await supabase
        .from("messages")
        .update({ likes: message.likes + 1 })
        .eq("id", id);

      if (error) throw error;

      // Optimistic update
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === id ? { ...msg, likes: msg.likes + 1 } : msg
        )
      );
    } catch (err) {
      console.error("Error liking message:", err);
    }
  };

  const compressImage = async (dataUrl: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxWidth = 800;
        const maxHeight = 600;

        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        if (height > maxHeight) {
          width = (width * maxHeight) / height;
          height = maxHeight;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.7));
        } else {
          resolve(dataUrl);
        }
      };
      img.src = dataUrl;
    });
  };

  return (
    <motion.div
      className="w-full max-w-4xl mx-auto mt-24 mb-16"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-2xl border border-white/20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <MessageCircle className="w-8 h-8 text-[#ff6b9d]" />
            <h2 className="font-lucy text-4xl md:text-5xl bg-linear-to-r from-[#7a8450] to-[#ff6b9d] bg-clip-text text-transparent">
              Leave Your Wishes
            </h2>
            <Heart className="w-8 h-8 text-[#ff6b9d] fill-current" />
          </div>
          <p className="font-caveat text-xl text-[#7a8450]/80">
            Share your love, draw something special, or leave a message us!
          </p>
          {!supabase && (
            <div className="mt-4 p-3 bg-yellow-100/50 rounded-lg">
              <p className="text-yellow-800 text-sm">
                ⚠️ Using local storage only. Messages won't sync across devices.
              </p>
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-12 h-12 text-[#ff6b9d] animate-spin" />
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-red-500 mb-4">{error}</p>
            <button
              onClick={fetchMessages}
              className="mt-4 px-6 py-2 bg-[#ff6b9d] text-white rounded-full font-caveat text-lg hover:opacity-90 transition-opacity"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <MessageForm onSubmit={handleSubmitMessage} />
            <MessageList
              messages={messages}
              onLike={handleLikeMessage}
              isLoading={isLoading}
            />
          </>
        )}

        {/* Connection Status */}
        <div className="mt-6 text-center text-sm text-[#7a8450]/60">
          <p>
            {supabase
              ? "All messages are saved to the cloud ☁️"
              : "Using local storage only 📱"}
          </p>
          <p className="text-xs mt-1">
            {messages.length} messages •{" "}
            {messages.filter((m) => m.drawing).length} drawings
          </p>
        </div>
      </div>
    </motion.div>
  );
}
