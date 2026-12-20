import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import CountUp from "../../helper/count-up";

const metrics = [
  { to: 16, label: "Services" },
  { to: 1260, prefix: "~", label: "API endpoints" },
  { to: 13, label: "PostgreSQL databases" },
  { to: 6400, prefix: "~", label: "Automated tests" },
];

function HeroSection() {
  return (
    <section className="relative pb-16 pt-10 md:pb-24 md:pt-16">
      <div className="hero-glow" aria-hidden />
      <div className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_20rem] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 border border-[#d6b48a]/40 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#d6b48a]">
            <span className="pulse-dot" aria-hidden />
            Open to roles · Salzburg · Remote
          </p>
          <h1 className="mt-6 font-serif text-[3.15rem] leading-[0.92] tracking-tight text-[#f4efe6] sm:text-6xl lg:text-[5.4rem]">
            <span className="block">Yeabsira</span>
            <span className="block text-gold">Dereje Alemayhu</span>
          </h1>
          <p className="mt-5 font-serif text-xl italic text-[#d6b48a] md:text-2xl">
            {personalData.designation}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#d9d3c8] md:text-lg">
            {personalData.description}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2 text-sm text-[#d9d3c8]">
            {["Lead Backend Engineer, Zagoal", "MSc Computer Science, Salzburg", "Java · Spring Boot · NestJS · Kafka"].map(
              (chip) => (
                <li key={chip} className="border border-white/15 bg-white/[0.02] px-3 py-1.5">
                  {chip}
                </li>
              )
            )}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/#contact"
              className="inline-flex items-center justify-center bg-[#d6b48a] px-6 py-3 text-sm font-medium text-[#1a1610] transition hover:-translate-y-0.5 hover:bg-[#e6c9a4]"
            >
              Get in touch
            </a>
            <a
              href={personalData.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-white/25 px-6 py-3 text-sm text-[#f4efe6] transition hover:-translate-y-0.5 hover:border-[#d6b48a]"
            >
              View resume (PDF)
            </a>
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-3 py-3 text-sm text-[#d6b48a] underline-offset-4 hover:underline"
            >
              GitHub
            </a>
            <a
              href={personalData.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-3 py-3 text-sm text-[#d6b48a] underline-offset-4 hover:underline"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[20rem] lg:mx-0">
          <div className="absolute -bottom-3 -right-3 h-full w-full border border-[#d6b48a]/60" aria-hidden />
          <div className="relative bg-[#f3eee4] p-3">
            <Image
              src={personalData.profile}
              alt="Yeabsira Dereje Alemayhu"
              width={640}
              height={760}
              priority
              className="h-auto w-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      <div className="relative mt-16">
        <p className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#b7b0a4]">
          The Zagoal platform at a glance
        </p>
        <dl className="grid grid-cols-2 border border-white/10 bg-[#0c0f0d]/80 md:grid-cols-4">
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={`px-5 py-6 md:px-7 md:py-8 ${i % 2 === 0 ? "border-r" : ""} ${
                i < 2 ? "border-b md:border-b-0" : ""
              } border-white/10 md:border-r md:last:border-r-0`}
            >
              <dd className="font-serif text-4xl text-[#d6b48a] md:text-5xl">
                <CountUp to={m.to} prefix={m.prefix} />
              </dd>
              <dt className="mt-2 text-[11px] uppercase tracking-[0.16em] text-[#b7b0a4]">{m.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default HeroSection;
