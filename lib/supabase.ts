// lib/supabase.ts

// Types
export interface DatabaseMessage {
  id: string;
  name: string;
  message: string;
  drawing: string | null;
  likes: number;
  created_at: string;
}

export interface AppMessage {
  id: string;
  name: string;
  message: string;
  drawing?: string;
  likes: number;
  timestamp: Date;
}

export interface NewMessage {
  name: string;
  message: string;
  drawing?: string;
  likes?: number;
}

// Helper function to transform database message to app message
export const transformDatabaseMessage = (msg: DatabaseMessage): AppMessage => ({
  id: msg.id,
  name: msg.name,
  message: msg.message,
  drawing: msg.drawing || undefined,
  likes: msg.likes,
  timestamp: new Date(msg.created_at),
});

// Client-side Supabase client
// Note: We only need the browser client for your use case since you're using "use client"
import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!;

// Create and export a singleton client for client components
let browserClient: ReturnType<typeof createBrowserClient> | null = null;

export const getSupabaseClient = () => {
  if (typeof window === "undefined") {
    throw new Error("getSupabaseClient can only be used in client components");
  }

  if (!browserClient) {
    browserClient = createBrowserClient(supabaseUrl, supabaseKey);
  }

  return browserClient;
};

// For server-side usage (API routes, server components)
export const createServerSupabaseClient = async () => {
  if (typeof window !== "undefined") {
    throw new Error(
      "createServerSupabaseClient can only be used in server components"
    );
  }

  // Dynamically import server-only modules
  const { createServerClient } = await import("@supabase/ssr");
  const { cookies } = await import("next/headers");

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Can be ignored in server components
        }
      },
    },
  });
};

// Simple client for use in MessagesSection (easier to use)
export const createClient = () => {
  if (typeof window === "undefined") {
    throw new Error("createClient can only be used in client components");
  }

  return createBrowserClient(supabaseUrl, supabaseKey);
};
