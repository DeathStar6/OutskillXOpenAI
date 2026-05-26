"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";
import { ErrorState } from "@/components/ErrorState";
import { friendlySupabaseError } from "@/lib/errors";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase";

type Mode = "login" | "signup";

export function AuthForm() {
  const router = useRouter();
  const supabase = getSupabaseBrowserClient();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!supabase) {
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        router.replace("/dashboard");
      }
    });
  }, [router, supabase]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!supabase || !isSupabaseConfigured()) {
      setError("Supabase is not configured yet. Add the public URL and anon key to .env.local.");
      return;
    }

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    const response =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });
    setLoading(false);

    if (response.error) {
      setError(friendlySupabaseError(response.error.message));
      return;
    }

    if (mode === "signup" && !response.data.session) {
      setMessage("Account created. Check your email if confirmation is enabled, then sign in.");
      setMode("login");
      return;
    }

    router.replace("/dashboard");
  }

  return (
    <div className="glass mx-auto w-full max-w-md rounded-lg p-6">
      <div className="mb-6">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-neon">
          {mode === "login" ? "Welcome back" : "Create account"}
        </p>
        <h1 className="mt-3 text-3xl font-black text-white">
          {mode === "login" ? "Log in to LearnLoop" : "Start your study loop"}
        </h1>
      </div>

      <div className="mb-5 grid grid-cols-2 rounded-md border border-line bg-black/20 p-1">
        {(["login", "signup"] as Mode[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setMode(item);
              setError("");
              setMessage("");
            }}
            className={`focus-ring rounded-md px-4 py-2 text-sm font-bold capitalize transition ${
              mode === item ? "bg-neon text-ink" : "text-mint hover:bg-neon/10"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-semibold text-emerald-50/80">Email</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            className="focus-ring mt-2 w-full rounded-md border border-line bg-black/30 px-4 py-3 text-white placeholder:text-emerald-50/35"
            placeholder="student@university.edu"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-emerald-50/80">Password</span>
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            className="focus-ring mt-2 w-full rounded-md border border-line bg-black/30 px-4 py-3 text-white placeholder:text-emerald-50/35"
            placeholder="At least 6 characters"
          />
        </label>

        {error ? <ErrorState message={error} /> : null}
        {message ? (
          <div className="rounded-lg border border-neon/30 bg-neon/10 p-4 text-sm text-mint">
            {message}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-md bg-neon px-5 py-3 font-black text-ink transition hover:bg-mint disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogIn size={18} />
          {loading ? "Please wait..." : mode === "login" ? "Log in" : "Sign up"}
        </button>
      </form>
    </div>
  );
}
