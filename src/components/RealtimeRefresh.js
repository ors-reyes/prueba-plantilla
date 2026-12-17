"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function RealtimeRefresh({ table }) {
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();
    let timer;

    const channel = supabase
      .channel(`cambios-${table}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table },
        () => {
          // Si llegan varios cambios seguidos, se recarga una sola vez
          clearTimeout(timer);
          timer = setTimeout(() => router.refresh(), 300);
        }
      )
      .subscribe();

    return () => {
      clearTimeout(timer);
      supabase.removeChannel(channel);
    };
  }, [table, router]);

  return null;
}