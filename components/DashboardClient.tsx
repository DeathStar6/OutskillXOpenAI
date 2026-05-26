"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Plus } from "lucide-react";
import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { SessionCard } from "@/components/SessionCard";
import { friendlySupabaseError } from "@/lib/errors";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import type { StudySession } from "@/lib/types";

export function DashboardClient() {
  const router = useRouter();
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);
  const [email, setEmail] = useState("");
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      if (!supabase) {
        setError("Supabase is not configured yet. Add your environment variables to load sessions.");
        setLoading(false);
        return;
      }

      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) {
        router.replace("/auth");
        return;
      }

      setEmail(sessionData.session.user.email ?? "student");
      const { data, error: fetchError } = await supabase
        .from("study_sessions")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) {
        setError(friendlySupabaseError(fetchError.message));
      } else {
        setSessions((data ?? []) as StudySession[]);
      }
      setLoading(false);
    }

    loadDashboard();
  }, [router, supabase]);

  async function handleSignOut() {
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.replace("/");
  }

  function openSession(id: string) {
    router.push(`/study?session=${id}`);
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <LoadingState label="Loading dashboard..." />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 md:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-neon">Dashboard</p>
          <h1 className="mt-2 text-3xl font-black text-white md:text-4xl">
            Welcome, {email.split("@")[0]}
          </h1>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/study"
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-neon px-5 py-3 font-black text-ink transition hover:bg-mint"
          >
            <Plus size={18} />
            New Study Session
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-line px-4 py-3 font-bold text-mint transition hover:bg-neon/10"
          >
            <LogOut size={18} />
            Sign out
          </button>
        </div>
      </div>

      {error ? <ErrorState message={error} /> : null}

      {!error && sessions.length === 0 ? (
        <section className="glass rounded-lg p-8 text-center">
          <h2 className="text-2xl font-black text-white">No sessions yet</h2>
          <p className="mx-auto mt-3 max-w-xl text-emerald-50/70">
            Create your first study session by pasting university notes and
            turning them into practical revision material.
          </p>
          <Link
            href="/study"
            className="focus-ring mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-neon px-5 py-3 font-black text-ink transition hover:bg-mint"
          >
            <Plus size={18} />
            Start now
          </Link>
        </section>
      ) : null}

      {sessions.length > 0 ? (
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onOpen={() => openSession(session.id)}
            />
          ))}
        </section>
      ) : null}
    </main>
  );
}
