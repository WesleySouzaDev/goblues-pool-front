"use client";

import { useActionState, useState } from "react";
import { changePassword } from "@/actions/account";
import { PasswordChecklist } from "@/components/password-checklist";
import { PasswordInput } from "@/components/password-input";
import { SubmitButton } from "@/components/submit-button";
import { FormMessage } from "@/components/ui/alert";
import { Field, fieldA11y } from "@/components/ui/field";
import { initialFormState } from "@/lib/form";

export function PasswordForm() {
  const [state, action] = useActionState(changePassword, initialFormState);
  const [newPassword, setNewPassword] = useState("");
  const [handled, setHandled] = useState(state);
  const errors = state.fieldErrors ?? {};

  // React resets uncontrolled fields after the action; clear the controlled one too on success.
  if (state !== handled) {
    setHandled(state);
    if (state.status === "success") setNewPassword("");
  }

  return (
    <form action={action} className="grid gap-5" noValidate>
      <FormMessage status={state.status} message={state.message} />

      <Field id="currentPassword" label="Senha atual" errors={errors.currentPassword}>
        <PasswordInput
          {...fieldA11y("currentPassword", errors.currentPassword)}
          autoComplete="current-password"
          required
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="newPassword"
          label="Nova senha"
          errors={errors.newPassword}
          className="sm:col-span-2"
          hint={<PasswordChecklist id="new-password-rules" value={newPassword} />}
        >
          <PasswordInput
            {...fieldA11y("newPassword", errors.newPassword)}
            aria-describedby={
              errors.newPassword ? "newPassword-error new-password-rules" : "new-password-rules"
            }
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </Field>
        <Field
          id="confirmPassword"
          label="Confirmar nova senha"
          errors={errors.confirmPassword}
          className="sm:col-span-2"
        >
          <PasswordInput
            {...fieldA11y("confirmPassword", errors.confirmPassword)}
            autoComplete="new-password"
            required
          />
        </Field>
      </div>

      <div className="flex justify-end">
        <SubmitButton pendingText="Alterando...">Alterar senha</SubmitButton>
      </div>
    </form>
  );
}
