import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { Activity, ArrowRight, Sparkles, UserRound } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardHeader, Skeleton } from "@/components/ui/card";
import { api } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Painel" };

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeZone: "America/Sao_Paulo",
});

export default function DashboardPage() {
  return (
    <div className="grid gap-8">
      <Suspense fallback={<GreetingSkeleton />}>
        <Greeting />
      </Suspense>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader
            icon={<UserRound className="size-4.5" aria-hidden />}
            title="Seu perfil"
            description="Dados da sua conta."
          />
          <Suspense fallback={<ProfileSkeleton />}>
            <ProfileSummary />
          </Suspense>
        </Card>

        <Card>
          <CardHeader
            icon={<Activity className="size-4.5" aria-hidden />}
            title="Status do sistema"
            description="Conexão com a API do GoBlues Pool."
          />
          <Suspense fallback={<Skeleton className="h-7 w-28 rounded-full" />}>
            <ApiStatus />
          </Suspense>
        </Card>

        <Card className="border-dashed bg-surface-muted/50 md:col-span-2">
          <CardHeader
            icon={<Sparkles className="size-4.5" aria-hidden />}
            title="Em breve, mais ferramentas"
            description="Os novos módulos aparecem aqui assim que forem liberados."
          />
        </Card>
      </div>
    </div>
  );
}

async function Greeting() {
  const user = await getCurrentUser();
  const firstName = user.name.split(" ")[0];
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Olá, {firstName} 👋</h1>
      <p className="mt-1 text-muted">Que bom ter você por aqui.</p>
    </div>
  );
}

async function ProfileSummary() {
  const user = await getCurrentUser();
  return (
    <>
      <dl className="grid gap-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Nome</dt>
          <dd className="truncate font-medium">{user.name}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">E-mail</dt>
          <dd className="truncate font-medium">{user.email}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Membro desde</dt>
          <dd className="font-medium">{dateFormat.format(new Date(user.createdAt))}</dd>
        </div>
      </dl>
      <Link
        href="/painel/conta"
        className={buttonVariants({ variant: "secondary", size: "sm", className: "mt-5" })}
      >
        Editar perfil <ArrowRight className="size-4" aria-hidden />
      </Link>
    </>
  );
}

async function getApiStatus(): Promise<"online" | "offline"> {
  "use cache";
  cacheLife("seconds");
  try {
    const { status } = await api.health();
    return status === "ok" ? "online" : "offline";
  } catch {
    return "offline";
  }
}

async function ApiStatus() {
  const status = await getApiStatus();
  const online = status === "online";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium",
        online ? "bg-success-soft text-success" : "bg-danger-soft text-danger",
      )}
    >
      <span className="relative flex size-2">
        {online ? (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
        ) : null}
        <span className={cn("relative inline-flex size-2 rounded-full", online ? "bg-success" : "bg-danger")} />
      </span>
      {online ? "Online" : "Indisponível"}
    </span>
  );
}

function GreetingSkeleton() {
  return (
    <div className="grid gap-2">
      <Skeleton className="h-8 w-56" />
      <Skeleton className="h-5 w-40" />
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="grid gap-3">
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-5 w-3/4" />
    </div>
  );
}
