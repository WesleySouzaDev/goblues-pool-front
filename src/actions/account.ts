"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { api, ApiError, type UpdateUserRequest } from "@/lib/api";
import { ME_TAG, requireToken } from "@/lib/auth";
import { apiErrorMessage } from "@/lib/errors";
import { fieldErrorsFrom, pickFields, type FormState } from "@/lib/form";
import { clearSession } from "@/lib/session";
import { DELETE_CONFIRMATION, passwordSchema, profileSchema } from "@/lib/validation";

/** Every action re-reads the session itself: never trust the client for authorization. */
async function updateMe(body: UpdateUserRequest): Promise<FormState | null> {
  const token = await requireToken();
  try {
    await api.updateMe(token, body);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      await clearSession();
      redirect("/entrar");
    }
    return { status: "error", message: apiErrorMessage(error) };
  }
  updateTag(ME_TAG);
  return null;
}

export async function updateProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const fields = pickFields(formData, ["name", "email"]);
  const parsed = profileSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrorsFrom(parsed.error), fields };
  }

  const failed = await updateMe(parsed.data);
  if (failed) return { ...failed, fields };
  return { status: "success", message: "Perfil atualizado.", fields: parsed.data };
}

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = passwordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrorsFrom(parsed.error) };
  }

  const { currentPassword, newPassword } = parsed.data;
  const failed = await updateMe({ currentPassword, newPassword });
  if (failed) {
    return failed.message === "A senha atual está incorreta."
      ? { status: "error", fieldErrors: { currentPassword: [failed.message] } }
      : failed;
  }
  return { status: "success", message: "Senha alterada com sucesso." };
}

export async function deleteAccount(_prev: FormState, formData: FormData): Promise<FormState> {
  if (formData.get("confirmation") !== DELETE_CONFIRMATION) {
    return {
      status: "error",
      fieldErrors: { confirmation: [`Digite ${DELETE_CONFIRMATION} para confirmar.`] },
    };
  }

  const token = await requireToken();
  try {
    await api.deleteMe(token);
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 401)) {
      return { status: "error", message: apiErrorMessage(error) };
    }
  }

  await clearSession();
  redirect("/");
}
