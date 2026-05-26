import Link from "next/link";
import { GraduationCap } from "lucide-react";

export function Navbar() {
  return (
    <header className="border-b border-line bg-ink/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-md">
          <span className="grid size-10 place-items-center rounded-md bg-neon text-ink">
            <GraduationCap size={22} />
          </span>
          <span className="text-lg font-black text-white">LearnLoop AI</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="focus-ring hidden rounded-md px-4 py-2 text-sm font-semibold text-emerald-50/76 transition hover:text-white sm:inline-flex"
          >
            Dashboard
          </Link>
          <Link
            href="/auth"
            className="focus-ring rounded-md border border-line px-4 py-2 text-sm font-bold text-mint transition hover:bg-neon/10"
          >
            Sign in
          </Link>
        </div>
      </nav>
    </header>
  );
}
