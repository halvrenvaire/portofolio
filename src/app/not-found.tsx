import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="container-page section-y">
      <p className="label-mono text-steel-500">404</p>
      <h1 className="mt-4 text-h1 font-extrabold">Halaman ini tidak ditemukan.</h1>
      <p className="mt-4 max-w-lg text-lead text-slate-500">Tautan mungkin sudah tidak berlaku. Kembali ke portofolio untuk melanjutkan.</p>
      <ButtonLink href="/" className="mt-8">
        <ArrowLeft aria-hidden className="size-4" /> Kembali ke beranda
      </ButtonLink>
    </section>
  );
}
