import { ApiError } from "./api";

// The API answers in English; translate the messages users can trigger.
const KNOWN: Record<string, string> = {
  "invalid email or password": "E-mail ou senha incorretos.",
  "email already registered": "Este e-mail já está cadastrado.",
  "param: currentPassword (type: string) is incorrect.": "A senha atual está incorreta.",
  "missing, invalid or expired token": "Sua sessão expirou. Entre novamente.",
};

export function apiErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) return "Algo deu errado. Tente novamente.";
  if (error.status === 0) return "Não foi possível conectar ao servidor. Tente novamente em instantes.";
  if (error.status >= 500) return "Erro no servidor. Tente novamente em instantes.";
  return KNOWN[error.message] ?? error.message;
}
