import Link from "next/link";
import { Droplets } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2 font-semibold tracking-tight text-fg", className)}
    >
      <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow-sm">
        <Droplets className="size-4.5" aria-hidden />
      </span>
      <span>
        GoBlues <span className="text-primary">Pool</span>
      </span>
    </Link>
  );
}
