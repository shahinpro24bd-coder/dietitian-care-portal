import { createClient } from "@supabase/supabase-js";
import { supabaseEnv } from "@/lib/supabase-env.server";
import { createFileRoute } from "@tanstack/react-router";

// Public: serves pictures uploaded from the admin panel (private storage folder).
export const Route = createFileRoute("/api/public/img/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const name = params._splat ?? "";
        if (!/^[a-zA-Z0-9._-]{1,200}$/.test(name)) return new Response("Not found", { status: 404 });
        const { url, key } = supabaseEnv();
        const sb = createClient(url!, key!, {
          auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
        });
        const { data, error } = await sb.storage.from("site-images").download(name);
        if (error || !data) return new Response("Not found", { status: 404 });
        return new Response(data, {
          headers: {
            "Content-Type": data.type || "application/octet-stream",
            "Cache-Control": "public, max-age=31536000, immutable",
          },
        });
      },
    },
  },
});
