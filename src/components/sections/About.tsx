import { profile } from "@/data/profile";
import { Content } from "@/components/ui/Content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function About() {
  const { about } = profile;
  return (
    <section id="about" aria-labelledby="about-title" className="section-y border-t border-line">
      <div className="container-page">
        <SectionHeader index="01" label="Tentang" title={<span id="about-title">Pembelajar yang terus membangun lewat proyek nyata.</span>} />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="font-display text-[clamp(1.375rem,1.2rem+0.9vw,1.875rem)] leading-snug font-semibold tracking-[-0.02em] text-navy-950">
              {about.lead}
            </p>
            <div className="mt-6 space-y-4 leading-relaxed text-slate-500">
              {about.paragraphs.map((p) => (
                <Content key={p} value={p} as="p" />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <dl className="divide-y divide-line border-y border-line">
              <Row term="Pendidikan">
                {about.education.map((e) => (
                  <div key={e.program}>
                    <p className="font-display text-lg font-bold text-navy-950">
                      <Content value={e.program} />
                    </p>
                    <p className="mt-1 text-slate-500">
                      <Content value={e.institution} />
                    </p>
                    <p className="mt-2 font-mono text-xs text-slate-500">
                      <Content value={e.period} />
                    </p>
                    {e.note && (
                      <p className="mt-2 text-sm text-slate-500">
                        <Content value={e.note} />
                      </p>
                    )}
                  </div>
                ))}
              </Row>
              <Row term="Minat">
                <ul className="flex flex-wrap gap-x-2 gap-y-1.5 text-navy-950">
                  {about.interests.map((i) => (
                    <li key={i} className="after:ml-2 after:text-line-strong after:content-['/'] last:after:content-none">
                      {i}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-slate-500">Bidang yang diminati dan sedang aktif dipelajari, bukan klaim keahlian.</p>
              </Row>
              <Row term="Perjalanan">
                <ol className="space-y-3">
                  {about.journey.map((j) => (
                    <li key={j.text} className="grid grid-cols-[3.5rem_1fr] gap-3">
                      <span className="pt-0.5 font-mono text-xs text-steel-500">
                        <Content value={j.year} />
                      </span>
                      <Content value={j.text} className="text-sm leading-relaxed text-navy-950" />
                    </li>
                  ))}
                </ol>
              </Row>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
      <dt className="label-mono pt-1 text-slate-500">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}
