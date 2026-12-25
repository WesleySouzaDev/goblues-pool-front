import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid flex-1 place-items-center px-4 py-24 text-center">
      <div>
        <p className="text-sm font-semibold text-primary">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Página não encontrada</h1>
        <p className="mt-3 text-muted">O endereço que você acessou não existe ou foi movido.</p>
        <Link href="/" className={buttonVariants({ className: "mt-8" })}>
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
