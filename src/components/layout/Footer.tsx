import Link from "next/link";
import { navItems } from "@/data/navigation";
import { profile } from "@/data/profile";
import { isPlaceholder } from "@/lib/utils";
import { Logo } from "./Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();
  const owner = isPlaceholder(profile.fullName) ? profile.shortName : profile.fullName;
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
            {profile.positioning.join(" · ")}. Membangun solusi berbasis teknologi melalui proyek nyata.
          </p>
        </div>
        <nav aria-label="Kaki halaman" className="md:col-span-4">
          <p className="label-mono mb-4 text-slate-500">Jelajahi</p>
          <ul className="grid grid-cols-2 gap-x-6">
            {navItems.map((n) => (
              <li key={n.id}>
                <Link
                  href={n.id === "home" ? "/" : `/#${n.id}`}
                  className="inline-flex min-h-10 items-center text-sm text-navy-950 transition-colors hover:text-steel-500"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="label-mono mb-4 text-slate-500">Terhubung</p>
          <SocialLinks />
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 font-mono text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {owner}. Hak cipta dilindungi.
          </p>
          <p>Tunjukkan karya. Jelaskan prosesnya. Buktikan dampaknya.</p>
        </div>
      </div>
    </footer>
  );
}
