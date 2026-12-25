import { z } from "zod";

// Mirrors the rules of the Go API (handler/validate.go), so most errors are
// caught before a round trip. The API still validates everything.

const MAX_PASSWORD_BYTES = 72; // bcrypt limit

export const passwordRules = [
  { id: "length", label: "Pelo menos 8 caracteres", test: (v: string) => [...v].length >= 8 },
  { id: "upper", label: "Uma letra maiúscula", test: (v: string) => /\p{Lu}/u.test(v) },
  { id: "lower", label: "Uma letra minúscula", test: (v: string) => /\p{Ll}/u.test(v) },
  { id: "digit", label: "Um número", test: (v: string) => /\p{Nd}/u.test(v) },
  { id: "symbol", label: "Um símbolo (!@#$...)", test: (v: string) => /[\p{P}\p{S}]/u.test(v) },
] as const;

const byteLength = (v: string) => new TextEncoder().encode(v).length;

const name = z
  .string()
  .trim()
  .min(1, { error: "Informe seu nome." })
  .max(120, { error: "Nome muito longo." });

const email = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, { error: "Informe seu e-mail." })
  .pipe(z.email({ error: "E-mail inválido." }));

const strongPassword = z
  .string()
  .refine((v) => byteLength(v) <= MAX_PASSWORD_BYTES, { error: "Senha muito longa." })
  .refine((v) => passwordRules.every((rule) => rule.test(v)), {
    error: "A senha não atende aos requisitos.",
  });

export const loginSchema = z.object({
  email,
  password: z.string().min(1, { error: "Informe sua senha." }),
});

export const registerSchema = z.object({
  name,
  email,
  password: strongPassword,
});

export const profileSchema = z.object({ name, email });

export const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, { error: "Informe sua senha atual." }),
    newPassword: strongPassword,
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    path: ["confirmPassword"],
    error: "As senhas não coincidem.",
  });

export const DELETE_CONFIRMATION = "EXCLUIR";
