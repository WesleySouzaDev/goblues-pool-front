import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { Skeleton } from "@/components/ui/card";
import { NavLinks } from "./nav-links";
import { UserMenu } from "./user-menu";

// The shell (header, nav) is static. Only the user menu reads the session,
// so it streams in behind its own boundary without blocking the page.
export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="sticky top-0 z-10 border-b border-border bg-surface/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Logo href="/painel" />
            <NavLinks className="hidden sm:flex" />
          </div>
          <Suspense fallback={<Skeleton className="h-9 w-36 rounded-full" />}>
            <UserMenu />
          </Suspense>
        </div>
        <NavLinks className="flex border-t border-border px-2 sm:hidden" />
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10">{children}</main>
    </div>
  );
}
