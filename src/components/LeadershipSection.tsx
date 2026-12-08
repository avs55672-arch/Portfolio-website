import { UserRound } from 'lucide-react';
import { TAQNEX_BRAND } from '../data/taqnex';
import { MaskedTextReveal, Reveal } from './MotionPrimitives';

export function LeadershipSection() {
  return (
    <section
      aria-labelledby="leadership-heading"
      className="bg-[#F7F9FC] py-20 lg:py-28 border-t border-[#0A1836]/10"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12">
          <div className="max-w-2xl space-y-2.5">
            <Reveal>
              <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
                Our Leadership · Meet Our Founders
              </p>
            </Reveal>
            <MaskedTextReveal delay={0.05}>
              <h2
                id="leadership-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#0A1836] text-balance leading-[1.12]"
              >
                Leadership Guided by{' '}
                <span className="taqnex-gradient-light">Accountability &amp; Vision</span>
              </h2>
            </MaskedTextReveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-relaxed text-[#334155]">
              Taqnex is led by its founding executive team—uniting technology, creative direction,
              and data-driven growth strategy for international partners.
            </p>
          </Reveal>
        </div>

        {/* Balanced 3-Column Founders Showcase */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {TAQNEX_BRAND.leadership.map((leader, idx) => (
            <Reveal key={leader.id} delay={idx * 0.08} className="h-full">
              <article className="group h-full flex flex-col overflow-hidden rounded-2xl border border-[#0A1836]/12 bg-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#183574]/28 hover:shadow-2xl hover:shadow-[#0A1836]/12">
                {/* Portrait Frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#05122B]">
                  {leader.portrait ? (
                    <img
                      src={leader.portrait}
                      alt={`${leader.name}, ${leader.designation} at Taqnex`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  ) : (
                    /* Dedicated Studio Placeholder Until Official Portrait Is Supplied */
                    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B2048] via-[#071A3E] to-[#05122B] p-6 text-center transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(124,192,255,0.16),transparent_65%)]"
                      />
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-white/15 bg-white/6 backdrop-blur-md shadow-inner transition-colors duration-300 group-hover:border-[#7CC0FF]/40 group-hover:bg-white/10">
                        <span className="font-display text-2xl font-bold tracking-tight text-white">
                          {leader.initials}
                        </span>
                      </div>
                      <div className="relative mt-5 inline-flex items-center gap-2 text-[12px] font-medium text-[#DCE6F5]">
                        <UserRound className="h-3.5 w-3.5 text-[#7CC0FF]" />
                        <span>Portrait Placeholder</span>
                      </div>
                      <p className="relative mt-1 max-w-[210px] text-[11.5px] leading-relaxed text-[#A8B9D4]">
                        Reserved for official photograph
                      </p>
                    </div>
                  )}

                  {/* Subtle Bottom Edge Polish */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#05122B]/35 to-transparent" />
                </div>

                {/* Crisp Editorial Profile Plate */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 bg-white">
                  <div className="space-y-1.5">
                    <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
                      {leader.designation}
                    </p>
                    <h3 className="font-display text-xl sm:text-[22px] lg:text-2xl font-semibold tracking-tight text-[#0A1836]">
                      {leader.name}
                    </h3>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#0A1836]/10 text-[12.5px] font-medium text-[#475569]">
                    Taqnex Leadership
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Preserved Verified Leadership Statement & Editorial Biography Slot */}
        <Reveal delay={0.14} className="mt-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch rounded-2xl border border-[#0A1836]/10 bg-white p-6 sm:p-9 shadow-xs">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-3">
              <div className="text-[12.5px] font-semibold text-[#0B4EDB]">
                Leadership Commitment · {TAQNEX_BRAND.founder.name}
              </div>
              <blockquote className="font-display text-lg sm:text-xl font-medium leading-relaxed text-[#0A1836]">
                &ldquo;{TAQNEX_BRAND.founder.verifiedStatement}&rdquo;
              </blockquote>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center rounded-xl border border-dashed border-[#183574]/30 bg-[#F7F9FC] p-5">
              <div className="text-[12.5px] font-semibold text-[#183574]">
                Official Biography Space
              </div>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#475569]">
                {TAQNEX_BRAND.founder.biographyPlaceholderNote}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
