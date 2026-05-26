import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { LoadingState } from "@/components/LoadingState";
import { StudyWorkspaceClient } from "@/components/StudyWorkspaceClient";

export default function StudyPage() {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={
          <main className="mx-auto max-w-7xl px-5 py-8 md:px-8">
            <LoadingState label="Opening workspace..." />
          </main>
        }
      >
        <StudyWorkspaceClient />
      </Suspense>
    </>
  );
}
