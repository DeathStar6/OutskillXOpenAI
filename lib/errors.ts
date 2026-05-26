export function friendlySupabaseError(message: string) {
  const lower = message.toLowerCase();

  if (lower.includes("relation") && lower.includes("study_sessions")) {
    return "The study_sessions table is missing. Run supabase/study_sessions.sql in your Supabase SQL editor.";
  }

  if (lower.includes("row-level security") || lower.includes("violates row-level security")) {
    return "Supabase blocked this save with Row Level Security. Make sure you are logged in and the RLS policies from supabase/study_sessions.sql are installed.";
  }

  if (lower.includes("invalid login credentials")) {
    return "The email or password is incorrect. Please check both and try again.";
  }

  if (lower.includes("email not confirmed")) {
    return "Please confirm your email address before logging in.";
  }

  if (lower.includes("failed to fetch") || lower.includes("network")) {
    return "Could not reach Supabase. Check your internet connection and environment variables.";
  }

  return message;
}
