import Image from "next/image";
import { BrandTile } from "@/components/brand-tile";
import { DeckCarousel } from "@/components/deck-carousel";
import { FloatingNav } from "@/components/floating-nav";
import { LoopVideo } from "@/components/loop-video";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import {
  certifications,
  contact,
  experiences,
  extracurriculars,
  intro,
  nav,
  projects,
  type Experience,
} from "@/content";

export default function Home() {
  return (
    <>
      <FloatingNav />
      <main>
        <Hero />

        <section id="experiences" className="px-4 pt-24 md:px-10 md:pt-32">
          <Heading>Experiences</Heading>
          <div className="mx-auto mt-12 flex max-w-[1320px] flex-col gap-6 md:mt-16 md:gap-10">
            {experiences.map((item, i) => (
              <Reveal key={item.brand}>
                <ExperienceCard item={item} dark={i % 2 === 1} />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="extracurricular" className="px-4 pt-24 md:px-10 md:pt-32">
          <Heading>Extracurricular</Heading>
          <div className="mx-auto mt-12 flex max-w-[1280px] flex-col gap-6 md:mt-16 md:gap-10">
            {extracurriculars.map((item, i) => (
              <Reveal key={item.title}>
                <article className="grid items-center gap-8 rounded-[30px] bg-ink p-5 pb-9 text-white md:p-10 lg:grid-cols-2 lg:gap-14 lg:py-20">
                  <div className={i % 2 === 0 ? "lg:order-last" : ""}>
                    <LoopVideo src={item.video} poster={item.poster} label={`${item.title} presentation`} />
                  </div>
                  <div className="px-1">
                    <CardTitle>{item.title}</CardTitle>
                    <p className="mt-6 text-base leading-[1.6] text-mist md:text-lg md:leading-[1.6]">{item.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="pt-24 md:pt-32">
          <Heading>Projects</Heading>
          <div className="mt-12 md:mt-16">
            <Marquee seconds={70}>
              {projects.map((project) => (
                <li
                  key={project.title}
                  className="mr-5 flex h-[540px] w-[320px] flex-col overflow-hidden rounded-[40px] bg-black text-white md:mr-8 md:w-[400px]"
                >
                  <div className="px-8 pb-6 pt-7">
                    <h3 className="text-xl font-medium tracking-[-0.2px] md:text-[22px]">{project.title}</h3>
                    <Bullets items={project.bullets} className="mt-3 space-y-1.5 text-[15px] leading-[1.4] text-mist" />
                  </div>
                  <div className="relative min-h-0 flex-1">
                    <Image src={project.image} alt={project.title} fill sizes="400px" loading="eager" fetchPriority="low" decoding="async" className="object-cover object-[50%_30%]" />
                  </div>
                </li>
              ))}
            </Marquee>
          </div>
        </section>

        <section id="powerpoint" className="px-4 py-24 md:px-10 md:py-32">
          <Heading note="Summary of key findings as slides from my recent projects">PowerPoint</Heading>
          <Reveal className="mt-10 md:mt-14">
            <DeckCarousel />
          </Reveal>
        </section>

        <section id="certifications" className="bg-black py-20 text-white md:py-28">
          <Heading note="Completed 16 certifications enhancing my skills in data analysis, SQL, and generative AI">
            Licenses and Certifications
          </Heading>
          <div className="mt-12 md:mt-16">
            <Marquee seconds={45} copies={4} fade>
              {certifications.map((cert) => (
                <li key={cert.name} className="mr-3 md:mr-4">
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${cert.name} certificate`}
                    className="grid size-40 place-items-center rounded-3xl ring-1 ring-inset ring-white/15 transition duration-300 hover:brightness-110 md:size-[280px] md:rounded-[40px]"
                    style={{ background: cert.background }}
                  >
                    <Image src={cert.logo} alt="" width={400} height={120} loading="eager" fetchPriority="low" className="h-auto w-[68%]" />
                  </a>
                </li>
              ))}
            </Marquee>
          </div>
        </section>

        <section id="contact" className="px-4 py-16 md:py-20">
          <Reveal className="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-8 rounded-[10px] bg-[#fafaff] py-20 md:flex-row md:gap-10 md:py-32">
            <h2 className="text-4xl font-medium tracking-[-1px] md:text-[42px]">Let&rsquo;s Connect!</h2>
            <div className="flex items-center gap-5">
              <ContactLink href={contact.linkedin} label="LinkedIn">
                <Image src="/logos/linkedin.svg" alt="" width={72} height={72} className="size-[68px]" />
              </ContactLink>
              <ContactLink href={contact.email} label="Email">
                <Image src="/logos/gmail.svg" alt="" width={72} height={54} className="w-[60px]" />
              </ContactLink>
              <ContactLink href={contact.resume} label="Resume">
                <ResumeIcon />
              </ContactLink>
            </div>
          </Reveal>
        </section>
      </main>
    </>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative bg-ink p-5 text-white lg:h-svh lg:min-h-[760px] lg:p-[30px]">
      <div className="relative mx-auto grid h-full min-h-[calc(100svh-40px)] max-w-[1600px] lg:min-h-0 lg:grid-cols-[1fr_45%]">
        <div className="absolute inset-0 overflow-hidden rounded-[10px] lg:relative lg:order-last">
          <Image
            src="/photos/portrait.jpg"
            alt="Portrait of Ahmed Yusuf"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover object-[50%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/20 lg:hidden" />
          <div className="absolute inset-x-0 top-0 h-[168px] bg-gradient-to-b from-ink/90 to-transparent" />
          <nav aria-label="Main" className="absolute inset-x-0 top-0 hidden justify-end gap-5 px-8 pt-6 lg:flex xl:gap-6">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-lg font-medium tracking-[-0.1px] text-[#d7dae0] transition-colors hover:text-white xl:text-[22px]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="relative flex flex-col justify-end p-5 pb-10 lg:justify-center lg:p-0 lg:pl-[50px] lg:pr-16">
          <h1 className="absolute left-5 top-5 text-xl font-medium lg:left-[50px] lg:top-6 lg:text-[22px]">Ahmed Yusuf</h1>
          <p className="flex w-fit items-center gap-2 rounded-2xl bg-chip px-2.5 py-1.5 text-sm leading-none text-mist">
            <span className="relative grid size-4 place-items-center" aria-hidden>
              <span className="absolute size-4 animate-ping rounded-full bg-white/40 motion-reduce:hidden" />
              <span className="absolute size-4 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white" />
            </span>
            Available for work
          </p>
          <p className="mt-5 max-w-[500px] text-xl leading-[1.5] tracking-[-0.3px] text-mist lg:mt-7 xl:text-[28px]">
            {intro}
          </p>
          <a
            href="#experiences"
            className="group mt-8 flex h-[60px] w-fit items-center gap-10 rounded-full bg-white/10 pl-9 pr-2.5 font-medium transition-colors hover:bg-white/20 lg:mt-10"
          >
            Portfolio
            <span className="grid size-10 place-items-center rounded-full bg-white text-ink">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="size-4 transition-transform duration-300 group-hover:rotate-[135deg]" aria-hidden>
                <path d="M6 18 18 6M8 6h10v10" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ item, dark }: { item: Experience; dark: boolean }) {
  const body = dark ? "text-mist" : "text-slate";
  return (
    <article
      className={`grid items-center gap-8 rounded-[10px] p-5 pb-8 md:p-[30px] lg:gap-[70px] ${
        dark
          ? "bg-ink text-white lg:grid-cols-[1fr_minmax(0,400px)]"
          : "bg-panel lg:grid-cols-[minmax(0,400px)_1fr]"
      }`}
    >
      <div className={`flex justify-center ${dark ? "lg:order-last" : ""}`}>
        <BrandTile brand={item.brand} />
      </div>
      <div className={dark ? "lg:pl-2" : "lg:pr-8"}>
        <CardTitle>{item.title}</CardTitle>
        <Bullets items={item.bullets} className={`mt-5 max-w-[680px] space-y-1 text-base leading-[1.5] md:text-lg md:leading-[1.5] ${body}`} />
        <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Tools">
          {item.tags.map((tag) => (
            <li key={tag} className="rounded-2xl bg-chip px-3 py-1.5 text-sm leading-none text-white">
              {tag}
            </li>
          ))}
        </ul>
        <figure className="mt-7 grid grid-cols-[24px_1fr] gap-x-2.5">
          <QuoteIcon />
          <div>
            <blockquote className={`max-w-[730px] text-[15px] leading-[1.45] tracking-[-0.2px] ${body}`}>{item.quote}</blockquote>
            <Image
              src="/photos/avatar.jpg"
              alt="Ahmed Yusuf"
              width={50}
              height={50}
              className="mt-5 size-[50px] rounded-full object-cover ring-1 ring-[#dbdad9]"
            />
          </div>
        </figure>
      </div>
    </article>
  );
}

function Heading({ children, note }: { children: React.ReactNode; note?: string }) {
  return (
    <Reveal className="px-4 text-center">
      <h2 className="text-[40px] font-medium leading-[1.1] tracking-[-0.8px] md:text-[50px]">{children}</h2>
      {note && <p className="mx-auto mt-3 max-w-[760px] text-base font-medium tracking-[-0.3px] opacity-75 md:text-lg">{note}</p>}
    </Reveal>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[32px] font-medium leading-[1.1] tracking-[-1px] md:text-[42px]">{children}</h3>;
}

function Bullets({ items, className }: { items: string[]; className: string }) {
  return (
    <ul className={`list-disc pl-5 ${className}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ContactLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="grid size-[76px] place-items-center rounded-2xl transition-transform duration-300 hover:-translate-y-1"
    >
      {children}
    </a>
  );
}

function QuoteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-6" aria-hidden>
      <path d="M4.600 17.300C3.550 16.200 3 15 3 13c0-3.500 2.450-6.600 6-8.200l.9 1.400c-3.300 1.800-4 4.100-4.200 5.600.5-.3 1.200-.4 1.900-.3 1.800.2 3.200 1.600 3.200 3.500a3.500 3.500 0 0 1-3.500 3.500c-1.100 0-2.100-.5-2.700-1.200zm10 0C13.550 16.200 13 15 13 13c0-3.500 2.450-6.600 6-8.200l.9 1.400c-3.300 1.800-4 4.100-4.200 5.600.5-.3 1.200-.4 1.900-.3 1.800.2 3.200 1.600 3.200 3.500a3.500 3.500 0 0 1-3.500 3.500c-1.100 0-2.100-.5-2.700-1.200z" />
    </svg>
  );
}

function ResumeIcon() {
  return (
    <svg viewBox="0 0 100 100" className="size-[68px]" aria-hidden>
      <circle cx="50" cy="50" r="50" fill="#000" />
      <path d="M26 22h40l8 8v48H26z" fill="#fff" />
      <circle cx="50" cy="35" r="7.500" />
      <path d="M38.500 52v-3a6 6 0 0 1 6-6h11a6 6 0 0 1 6 6v3zM32 59h36v3.500H32zM32 68h36v3.500H32z" />
    </svg>
  );
}
