import { MarqueeSocietyLogo } from "@/components/icons";
import { Container } from "@/components/_ui";
import { MARQUEE_SOCIETIES } from "@/data/societies";

export function SocietyMarquee() {
  return (
    <section
      id="societies"
      aria-label="Global collection societies reconciled by Monetunes"
      className="pb-10 pt-0 md:pb-16"
    >
      <Container>
        <div className="overflow-hidden border-t border-white/[0.08] pt-7">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B8B8B8]">
            WE RECONCILE ACROSS 200+ SOCIETIES
          </p>

          <div className="marquee-group relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0A0A0A] to-transparent md:w-32" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0A0A0A] to-transparent md:w-32" />

            <div className="animate-marquee flex w-max items-center gap-12 sm:gap-16">
              {[0, 1].map((trackIndex) => (
                <div
                  key={trackIndex}
                  className="flex shrink-0 items-center gap-12 sm:gap-16"
                  aria-hidden={trackIndex === 1}
                >
                  {MARQUEE_SOCIETIES.map((society) => (
                    <div
                      key={`${trackIndex}-${society.id}`}
                      title={`${society.name} (${society.territory})`}
                      className="flex h-12 shrink-0 items-center justify-center px-1.5 text-zinc-300"
                    >
                      <MarqueeSocietyLogo id={society.id} name={society.name} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
