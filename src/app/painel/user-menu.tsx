import { LogOut } from "lucide-react";
import { logout } from "@/actions/auth";
import { getCurrentUser } from "@/lib/auth";

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts.at(-1)![0] : "")).toUpperCase();
}

export async function UserMenu() {
  const user = await getCurrentUser();
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 rounded-full border border-border py-1 pr-3 pl-1">
        <span
          aria-hidden
          className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-sky-500 to-cyan-400 text-xs font-semibold text-white"
        >
          {initials(user.name)}
        </span>
        <span className="max-w-32 truncate text-sm font-medium">{user.name}</span>
      </div>
      <form action={logout}>
        <button
          type="submit"
          title="Sair"
          aria-label="Sair"
          className="grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-ring"
        >
          <LogOut className="size-4" aria-hidden />
        </button>
      </form>
    </div>
  );
}
