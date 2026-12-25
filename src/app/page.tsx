import Link from "next/link";
import { ArrowRight, ShieldCheck, Smartphone, Waves } from "lucide-react";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";

// Fully static: prerendered at build time and served from the CDN.

const features = [
  {
    icon: Waves,
    title: "Feito para o piscineiro",
    text: "Pensado para a rotina de quem cuida de piscinas, sem telas complicadas nem recursos que você não usa.",
  },
  {
    icon: Smartphone,
    title: "No celular, entre uma visita e outra",
    text: "Interface leve e responsiva, que abre rápido mesmo com a internet fraca do quintal do cliente.",
  },
  {
    icon: ShieldCheck,
    title: "Seus dados protegidos",
    text: "Senhas criptografadas e sessão protegida. Só você acessa as informações da sua conta.",
  },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-border/60 bg-bg/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <nav className="flex items-center gap-2">
            <Link href="/entrar" className={buttonVariants({ variant: "ghost" })}>
              Entrar
            </Link>
            <Link href="/cadastro" className={buttonVariants()}>
              Criar conta
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_70%_20%,color-mix(in_oklab,var(--accent)_25%,transparent),transparent),radial-gradient(50%_50%_at_10%_80%,color-mix(in_oklab,var(--primary)_18%,transparent),transparent)]"
          />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-2">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                Para profissionais de limpeza de piscinas
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Seu trabalho com piscinas,{" "}
                <span className="bg-gradient-to-r from-sky-600 to-cyan-500 bg-clip-text text-transparent dark:from-sky-400 dark:to-cyan-300">
                  organizado
                </span>
                .
              </h1>
              <p className="mt-6 max-w-xl text-lg text-pretty text-muted">
                O GoBlues Pool junta o que o piscineiro precisa no dia a dia em um só lugar, para
                você gastar menos tempo com papelada e mais tempo com seus clientes.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/cadastro" className={buttonVariants({ size: "lg" })}>
                  Começar agora <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link href="/entrar" className={buttonVariants({ size: "lg", variant: "secondary" })}>
                  Já tenho conta
                </Link>
              </div>
            </div>

            <PoolIllustration />
          </div>
        </section>

        <section className="border-t border-border bg-surface">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-border bg-bg p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h2 className="mt-4 font-semibold">{title}</h2>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:px-6">
          <Logo className="text-sm" />
          <p>Feito para quem mantém as piscinas limpas.</p>
        </div>
      </footer>
    </>
  );
}

/** Decorative, CSS/SVG only: no image request. */
function PoolIllustration() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[4/3] w-full max-w-lg">
      <div className="absolute inset-0 rotate-2 rounded-[2rem] bg-gradient-to-br from-sky-200 to-cyan-100 dark:from-sky-900/60 dark:to-cyan-900/40" />
      <div className="absolute inset-3 -rotate-1 overflow-hidden rounded-[1.6rem] border-8 border-white bg-gradient-to-b from-cyan-300 via-sky-400 to-sky-600 shadow-2xl dark:border-slate-200/90">
        <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 400 300" preserveAspectRatio="none">
          <defs>
            <pattern id="tiles" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#tiles)" />
        </svg>
        <svg className="absolute inset-x-0 top-6 h-24 w-full text-white/50" viewBox="0 0 400 60" preserveAspectRatio="none">
          <path d="M0 30 Q50 10 100 30 T200 30 T300 30 T400 30" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M0 50 Q50 30 100 50 T200 50 T300 50 T400 50" fill="none" stroke="currentColor" strokeWidth="2" opacity=".6" />
        </svg>
        <div className="absolute right-[18%] bottom-[22%] size-16 rounded-full border-2 border-white/60" />
        <div className="absolute right-[14%] bottom-[16%] size-28 rounded-full border border-white/40" />
        <div className="absolute right-[10%] bottom-[10%] size-40 rounded-full border border-white/20" />
      </div>
    </div>
  );
}
