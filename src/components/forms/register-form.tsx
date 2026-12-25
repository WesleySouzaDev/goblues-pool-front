"use client";

import { useActionState, useState } from "react";
import { register } from "@/actions/auth";
import { PasswordChecklist } from "@/components/password-checklist";
import { PasswordInput } from "@/components/password-input";
import { SubmitButton } from "@/components/submit-button";
import { FormMessage } from "@/components/ui/alert";
import { Field, fieldA11y } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { initialFormState } from "@/lib/form";

export function RegisterForm() {
  const [state, action] = useActionState(register, initialFormState);
  const [password, setPassword] = useState("");
  const errors = state.fieldErrors ?? {};

  return (
    <form action={action} className="grid gap-5" noValidate>
      <FormMessage status={state.status} message={state.message} />

      <Field id="name" label="Nome" errors={errors.name}>
        <Input
          {...fieldA11y("name", errors.name)}
          autoComplete="name"
          placeholder="Seu nome"
          defaultValue={state.fields?.name}
          required
          autoFocus
        />
      </Field>

      <Field id="email" label="E-mail" errors={errors.email}>
        <Input
          {...fieldA11y("email", errors.email)}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="voce@exemplo.com"
          defaultValue={state.fields?.email}
          required
        />
      </Field>

      <Field
        id="password"
        label="Senha"
        errors={errors.password}
        hint={<PasswordChecklist id="password-rules" value={password} />}
      >
        <PasswordInput
          {...fieldA11y("password", errors.password)}
          aria-describedby={errors.password ? "password-error password-rules" : "password-rules"}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </Field>

      <SubmitButton size="lg" pendingText="Criando conta...">
        Criar conta
      </SubmitButton>
    </form>
  );
}
