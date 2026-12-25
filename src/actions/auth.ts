"use server";

import { redirect } from "next/navigation";
import { api } from "@/lib/api";
import { apiErrorMessage } from "@/lib/errors";
import { fieldErrorsFrom, pickFields, type FormState } from "@/lib/form";
import { clearSession, setSession } from "@/lib/session";
import { safeRedirectPath } from "@/lib/utils";
import { loginSchema, registerSchema } from "@/lib/validation";

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const fields = pickFields(formData, ["email"]);
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrorsFrom(parsed.error), fields };
  }

  try {
    const { token } = await api.login(parsed.data);
    await setSession(token);
  } catch (error) {
    return { status: "error", message: apiErrorMessage(error), fields };
  }

  redirect(safeRedirectPath(formData.get("next")));
}

export async function register(_prev: FormState, formData: FormData): Promise<FormState> {
  const fields = pickFields(formData, ["name", "email"]);
  const parsed = registerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrorsFrom(parsed.error), fields };
  }

  try {
    const { token } = await api.register(parsed.data);
    await setSession(token);
  } catch (error) {
    return { status: "error", message: apiErrorMessage(error), fields };
  }

  redirect("/painel");
}

export async function logout() {
  await clearSession();
  redirect("/entrar");
}
