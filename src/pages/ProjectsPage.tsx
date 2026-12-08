import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Eye } from 'lucide-react';
import {
  MagneticButton,
  MaskedTextReveal,
  Reveal,
} from '../components/MotionPrimitives';
import { PortfolioShowcaseSlider } from '../components/PortfolioShowcaseSlider';
import { ProjectLightboxModal } from '../components/ProjectLightboxModal';
import { useRouter } from '../context/RouterContext';
import { ProjectItem, VERIFIED_PROJECTS } from '../data/taqnex';

type FilterCategory = 'All' | 'E-Commerce' | 'Web Platform' | 'Corporate Web';

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'E-Commerce',
  'Web Platform',
  'Corporate Web',
];

export function ProjectsPage() {
  const { navigate } = useRouter();
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'All'
      ? VERIFIED_PROJECTS
      : VERIFIED_PROJECTS.filter((p) => p.category === filter);

  return (
    <div>
      {/* Portfolio Hero */}
      <section className="bg-[#05122B] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-[13px] font-semibold tracking-wide text-[#7CC0FF]">
              Portfolio &amp; Projects
            </p>
            <MaskedTextReveal immediate>
              <h1
                className="font-display font-bold tracking-tight text-white text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}
              >
                Verified Client Platforms{' '}
                <span className="taqnex-gradient-dark">Delivered by Taqnex</span>
              </h1>
            </MaskedTextReveal>
            <p className="text-[16.5px] leading-relaxed text-[#DCE6F5]">
              Explore live e-commerce stores, sustainability software platforms, and corporate web
              experiences engineered by our team. Click any project to inspect it in detail or visit
              the live website.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="mt-10 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/14 bg-[#0B2048] p-1.5">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`rounded-lg px-4 py-2 text-[13.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === option
                    ? 'bg-[#0E5AF2] text-white shadow-xs'
                    : 'text-[#DCE6F5] hover:text-white'
                }`}
              >
                {option === 'All' ? 'All Projects' : option}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Horizontal Portfolio Slider */}
      <PortfolioShowcaseSlider
        projects={visibleProjects}
        eyebrow="Interactive Showcase"
        title="Drag or Step Through Live Projects"
        onSelectProject={setSelectedProject}
      />

      {/* Full Editorial Asymmetrical Archive */}
      <section className="bg-white py-16 lg:py-24 border-t border-[#0A1836]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal className="pb-10">
            <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
              Complete Archive
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A1836]">
              Editorial Project Directory
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
            {visibleProjects.map((project, idx) => {
              const isLeadCard = idx === 0 && filter === 'All';
              return (
                <Reveal
                  key={project.id}
                  delay={idx * 0.05}
                  className={isLeadCard ? 'md:col-span-2 lg:col-span-12' : 'lg:col-span-6'}
                >
                  <article
                    data-cursor="view"
                    onClick={() => setSelectedProject(project)}
                    className={`group overflow-hidden rounded-2xl border border-[#0A1836]/10 bg-[#F7F9FC] transition-shadow duration-300 hover:shadow-2xl hover:shadow-[#0A1836]/10 cursor-pointer ${
                      isLeadCard ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col h-full'
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden bg-[#EFF1F5] ${
                        isLeadCard
                          ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] border-b lg:border-b-0 lg:border-r border-[#0A1836]/8'
                          : 'aspect-[16/10] border-b border-[#0A1836]/8'
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} project showcase`}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        aria-label={`Preview ${project.title}`}
                        className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-[#05122B]/90 backdrop-blur-sm px-3.5 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#0E5AF2] cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Quick Preview
                      </button>
                    </div>

                    <div
                      className={`flex flex-col justify-between p-6 sm:p-8 space-y-6 bg-white ${
                        isLeadCard ? 'lg:col-span-5' : 'flex-1'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-[#475569]">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.serviceLine}</span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0A1836]">
                          {project.title}
                        </h3>
                        <p className="text-[15px] leading-relaxed text-[#334155]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#0A1836]/10">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#183574] hover:text-[#0E5AF2] transition-colors cursor-pointer"
                        >
                          Inspect Project
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>

                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#F7F9FC] border border-[#0A1836]/12 px-4 py-2 text-[13px] font-semibold text-[#0A1836] hover:border-[#183574] hover:bg-[#EFF4FF] transition-colors"
                        >
                          Visit Live Website
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#0B4EDB]" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio CTA */}
      <section className="bg-[#071A3E] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Have a Project Ready to Build or Scale?
            </h2>
            <p className="text-[15px] text-[#DCE6F5]">
              Let&apos;s discuss your goals across Web Development or Digital Marketing.
            </p>
          </div>
          <MagneticButton
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0E5AF2] px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Start Your Project</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>

      <ProjectLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
