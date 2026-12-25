"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useActionState } from "react";
import { login } from "@/actions/auth";
import { PasswordInput } from "@/components/password-input";
import { SubmitButton } from "@/components/submit-button";
import { Alert, FormMessage } from "@/components/ui/alert";
import { Field, fieldA11y } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { initialFormState } from "@/lib/form";

// Only these tiny pieces read the URL, so the form itself stays in the static shell.
function NextInput() {
  const next = useSearchParams().get("next");
  return next ? <input type="hidden" name="next" value={next} /> : null;
}

function ExpiredNotice() {
  const expired = useSearchParams().has("expirado");
  return expired ? <Alert tone="info">Sua sessão expirou. Entre novamente.</Alert> : null;
}

export function LoginForm() {
  const [state, action] = useActionState(login, initialFormState);
  const errors = state.fieldErrors ?? {};

  return (
    <form action={action} className="grid gap-5" noValidate>
      <Suspense>
        <ExpiredNotice />
        <NextInput />
      </Suspense>
      <FormMessage status={state.status} message={state.message} />

      <Field id="email" label="E-mail" errors={errors.email}>
        <Input
          {...fieldA11y("email", errors.email)}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="voce@exemplo.com"
          defaultValue={state.fields?.email}
          required
          autoFocus
        />
      </Field>

      <Field id="password" label="Senha" errors={errors.password}>
        <PasswordInput {...fieldA11y("password", errors.password)} autoComplete="current-password" required />
      </Field>

      <SubmitButton size="lg" pendingText="Entrando...">
        Entrar
      </SubmitButton>
    </form>
  );
}
