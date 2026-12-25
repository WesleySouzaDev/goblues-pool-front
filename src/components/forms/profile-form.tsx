"use client";

import { useActionState } from "react";
import { updateProfile } from "@/actions/account";
import { SubmitButton } from "@/components/submit-button";
import { FormMessage } from "@/components/ui/alert";
import { Field, fieldA11y } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { initialFormState } from "@/lib/form";

export function ProfileForm({ name, email }: { name: string; email: string }) {
  const [state, action] = useActionState(updateProfile, initialFormState);
  const errors = state.fieldErrors ?? {};

  return (
    <form action={action} className="grid gap-5" noValidate>
      <FormMessage status={state.status} message={state.message} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Nome" errors={errors.name}>
          <Input
            {...fieldA11y("name", errors.name)}
            autoComplete="name"
            defaultValue={state.fields?.name ?? name}
            required
          />
        </Field>
        <Field id="email" label="E-mail" errors={errors.email}>
          <Input
            {...fieldA11y("email", errors.email)}
            type="email"
            autoComplete="email"
            inputMode="email"
            defaultValue={state.fields?.email ?? email}
            required
          />
        </Field>
      </div>
      <div className="flex justify-end">
        <SubmitButton pendingText="Salvando...">Salvar alterações</SubmitButton>
      </div>
    </form>
  );
}
