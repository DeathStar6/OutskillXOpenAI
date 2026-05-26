import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";

export default function AuthPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <div className="w-full">
        <div className="mb-8 text-center">
          <Link href="/" className="focus-ring rounded-md text-2xl font-black text-white">
            LearnLoop AI
          </Link>
        </div>
        <AuthForm />
      </div>
    </main>
  );
}
