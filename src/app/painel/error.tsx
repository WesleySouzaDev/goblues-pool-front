"use client";

import { CloudOff } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PanelError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-border bg-surface px-6 py-16 text-center">
      <span className="grid size-12 place-items-center rounded-xl bg-danger-soft text-danger">
        <CloudOff className="size-6" aria-hidden />
      </span>
      <h1 className="mt-4 text-xl font-semibold">Não foi possível carregar</h1>
      <p className="mt-2 max-w-sm text-sm text-muted">
        O servidor não respondeu. Verifique sua conexão e tente novamente.
      </p>
      <Button className="mt-6" onClick={() => retry()}>
        Tentar novamente
      </Button>
    </div>
  );
}
