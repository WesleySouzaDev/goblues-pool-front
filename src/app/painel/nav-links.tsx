"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, UserCog } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/painel", label: "Painel", icon: LayoutDashboard },
  { href: "/painel/conta", label: "Minha conta", icon: UserCog },
] as const;

export function NavLinks({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Principal" className={cn("items-center gap-1", className)}>
      {links.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors",
              active ? "text-primary sm:bg-primary-soft" : "text-muted hover:bg-surface-muted hover:text-fg",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
