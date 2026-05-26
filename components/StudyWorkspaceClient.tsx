"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Save } from "lucide-react";
import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { ResultTabs } from "@/components/ResultTabs";
import { StudyInput } from "@/components/StudyInput";
import { friendlySupabaseError } from "@/lib/errors";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import { storedToContent, toStoredOutputs } from "@/lib/study";
import type { StudyContent, StudyContentResponse, StudySession } from "@/lib/types";

export function StudyWorkspaceClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session");
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);
  const [userId, setUserId] = useState("");
  const [input, setInput] = useState("");
  const [content, setContent] = useState<StudyContent | null>(null);
  const [loading, setLoading] = useState(Boolean(sessionId));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedMessage, setSavedMessage] = useState("");
  const [savedSessionId, setSavedSessionId] = useState(sessionId);
  const [fallbackNotice, setFallbackNotice] = useState("");

  useEffect(() => {
    async function boot() {
      if (!supabase) {
        setError("Supabase is not configured yet. You can generate content, but saving requires Supabase env vars.");
        setLoading(false);
        return;
      }

      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) {
        router.replace("/auth");
        return;
      }

      setUserId(sessionData.session.user.id);

      if (!sessionId) {
        setLoading(false);
        return;
      }

      const { data, error: fetchError } = await supabase
        .from("study_sessions")
        .select("*")
        .eq("id", sessionId)
        .single();

      if (fetchError) {
        setError(friendlySupabaseError(fetchError.message));
      } else if (data) {
        const session = data as StudySession;
        setInput(session.input_text);
        setContent(storedToContent(session));
        setSavedSessionId(session.id);
        setFallbackNotice("");
      }
      setLoading(false);
    }

    boot();
  }, [router, sessionId, supabase]);

  async function generate() {
    setError("");
    setSavedMessage("");
    setFallbackNotice("");
    if (!input.trim()) {
      setError("Paste some study material before generating.");
      return;
    }

    let response: Response;
    let data: StudyContentResponse | { error?: string };

    try {
      setLoading(true);
      response = await fetch("/api/generate-study-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input_text: input })
      });
      data = (await response.json()) as StudyContentResponse | { error?: string };
    } catch {
      setLoading(false);
      setError("Could not reach the AI route. Make sure the app is running and try again.");
      return;
    }

    setLoading(false);

    if (!response.ok) {
      const message = "error" in data ? data.error : undefined;
      setError(message ?? "Could not generate study content.");
      return;
    }

    const generatedContent = data as StudyContentResponse;
    setFallbackNotice(
      generatedContent.fallback_used
        ? generatedContent.fallback_notice ?? "Demo fallback used because live AI was unavailable."
        : ""
    );
    setContent(generatedContent);
    await persistSession(generatedContent, true);
  }

  async function persistSession(contentToSave: StudyContent, automatic = false) {
    setError("");
    if (!automatic) {
      setSavedMessage("");
    }

    if (!supabase) {
      if (!automatic) {
        setError("Supabase is not configured, so this session cannot be saved yet.");
      }
      return false;
    }

    if (!userId) {
      if (!automatic) {
        setError("Log in before saving this study session.");
      }
      return false;
    }

    setSaving(true);
    const payload = {
      user_id: userId,
      title: contentToSave.title,
      input_text: input,
      ...toStoredOutputs(contentToSave)
    };

    const currentSessionId = savedSessionId ?? sessionId;
    const request = currentSessionId
      ? supabase.from("study_sessions").update(payload).eq("id", currentSessionId).select().single()
      : supabase.from("study_sessions").insert(payload).select().single();

    const { data, error: saveError } = await request;
    setSaving(false);

    if (saveError) {
      setError(friendlySupabaseError(saveError.message));
      return false;
    }

    setSavedMessage(automatic ? "Generated and saved to your dashboard." : "Session saved to your dashboard.");
    if (!currentSessionId && data?.id) {
      setSavedSessionId(data.id);
      router.replace(`/study?session=${data.id}`);
    }

    return true;
  }

  async function saveSession() {
    if (!content) {
      setError("Generate study content before saving.");
      return;
    }

    await persistSession(content);
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 md:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-neon">Study Workspace</p>
          <h1 className="mt-2 text-3xl font-black text-white md:text-4xl">
            Build a practical learning kit
          </h1>
        </div>
        {content ? (
          <button
            type="button"
            onClick={saveSession}
            disabled={saving || loading}
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-neon px-5 py-3 font-black text-ink transition hover:bg-mint disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={18} />
            {saving ? "Saving..." : savedSessionId ? "Save again" : "Save session"}
          </button>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <StudyInput value={input} onChange={setInput} onGenerate={generate} loading={loading} />
          {error ? <ErrorState message={error} /> : null}
          {savedMessage ? (
            <div className="rounded-lg border border-neon/30 bg-neon/10 p-4 text-sm text-mint">
              {savedMessage}
            </div>
          ) : null}
          {fallbackNotice ? (
            <div className="rounded-lg border border-yellow-300/30 bg-yellow-300/10 p-4 text-sm text-yellow-100">
              {fallbackNotice}
            </div>
          ) : null}
        </div>
        <div>
          {loading ? <LoadingState /> : null}
          {!loading && content ? <ResultTabs content={content} /> : null}
          {!loading && !content ? (
            <div className="glass rounded-lg p-8 text-center">
              <h2 className="text-2xl font-black text-white">Ready when your notes are</h2>
              <p className="mx-auto mt-3 max-w-xl text-emerald-50/70">
                Paste material on the left and generate a concise study kit
                with explanations, examples, quiz questions, flashcards, and a
                revision plan.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
