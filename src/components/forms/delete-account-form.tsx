"use client";

import { useActionState, useState } from "react";
import { deleteAccount } from "@/actions/account";
import { SubmitButton } from "@/components/submit-button";
import { FormMessage } from "@/components/ui/alert";
import { Field, fieldA11y } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { initialFormState } from "@/lib/form";
import { DELETE_CONFIRMATION } from "@/lib/validation";

export function DeleteAccountForm() {
  const [state, action] = useActionState(deleteAccount, initialFormState);
  const [confirmation, setConfirmation] = useState("");
  const errors = state.fieldErrors ?? {};

  return (
    <form action={action} className="grid gap-5" noValidate>
      <FormMessage status={state.status} message={state.message} />
      <Field
        id="confirmation"
        label={`Digite ${DELETE_CONFIRMATION} para confirmar`}
        errors={errors.confirmation}
      >
        <Input
          {...fieldA11y("confirmation", errors.confirmation)}
          autoComplete="off"
          spellCheck={false}
          value={confirmation}
          onChange={(e) => setConfirmation(e.target.value)}
          className="sm:max-w-xs"
        />
      </Field>
      <div>
        <SubmitButton
          variant="danger"
          disabled={confirmation !== DELETE_CONFIRMATION}
          pendingText="Excluindo..."
        >
          Excluir minha conta
        </SubmitButton>
      </div>
    </form>
  );
}
