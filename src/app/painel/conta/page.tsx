import type { Metadata } from "next";
import { Suspense } from "react";
import { KeyRound, TriangleAlert, UserRound } from "lucide-react";
import { DeleteAccountForm } from "@/components/forms/delete-account-form";
import { PasswordForm } from "@/components/forms/password-form";
import { ProfileForm } from "@/components/forms/profile-form";
import { Card, CardHeader, Skeleton } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Minha conta" };

// Only the profile form needs the user; the other sections are in the static shell.
export default function AccountPage() {
  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Minha conta</h1>
        <p className="mt-1 text-muted">Gerencie seus dados de acesso.</p>
      </div>

      <Card>
        <CardHeader
          icon={<UserRound className="size-4.5" aria-hidden />}
          title="Perfil"
          description="Seu nome e o e-mail usado para entrar."
        />
        <Suspense fallback={<ProfileFormSkeleton />}>
          <ProfileSection />
        </Suspense>
      </Card>

      <Card>
        <CardHeader
          icon={<KeyRound className="size-4.5" aria-hidden />}
          title="Senha"
          description="Para trocar a senha, confirme a senha atual."
        />
        <PasswordForm />
      </Card>

      <Card className="border-danger/40">
        <header className="mb-5 flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-danger-soft text-danger">
            <TriangleAlert className="size-4.5" aria-hidden />
          </span>
          <div>
            <h2 className="text-base font-semibold text-danger">Excluir conta</h2>
            <p className="mt-0.5 text-sm text-muted">
              Sua conta será removida e você perderá o acesso. Essa ação não pode ser desfeita.
            </p>
          </div>
        </header>
        <DeleteAccountForm />
      </Card>
    </div>
  );
}

async function ProfileSection() {
  const user = await getCurrentUser();
  return <ProfileForm name={user.name} email={user.email} />;
}

function ProfileFormSkeleton() {
  return (
    <div className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Skeleton className="h-[4.25rem]" />
        <Skeleton className="h-[4.25rem]" />
      </div>
      <Skeleton className="ml-auto h-10 w-40" />
    </div>
  );
}
