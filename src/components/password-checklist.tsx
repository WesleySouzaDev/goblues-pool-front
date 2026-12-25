import { Check, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { passwordRules } from "@/lib/validation";

export function PasswordChecklist({ value, id }: { value: string; id?: string }) {
  return (
    <ul id={id} className="grid grid-cols-1 gap-1 text-xs sm:grid-cols-2" aria-label="Requisitos da senha">
      {passwordRules.map((rule) => {
        const ok = rule.test(value);
        return (
          <li
            key={rule.id}
            className={cn("flex items-center gap-1.5 transition-colors", ok ? "text-success" : "text-muted")}
          >
            {ok ? <Check className="size-3.5" aria-hidden /> : <Circle className="size-3" aria-hidden />}
            <span>{rule.label}</span>
            <span className="sr-only">{ok ? "(atendido)" : "(pendente)"}</span>
          </li>
        );
      })}
    </ul>
  );
}
