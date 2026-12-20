import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";

function HeroSection() {
  return (
    <section className="relative pb-16 pt-10 md:pb-24 md:pt-16">
      <div className="hero-glow" aria-hidden />
      <div className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_20rem] lg:gap-16">
        <div>
          <h1 className="font-serif text-[3.15rem] leading-[0.92] tracking-tight text-[#f4efe6] sm:text-6xl lg:text-[5.4rem]">
            <span className="block">Yeabsira</span>
            <span className="block text-gold">Dereje Alemayhu</span>
          </h1>
          <p className="mt-5 font-serif text-xl italic text-[#d6b48a] md:text-2xl">
            {personalData.designation}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#d9d3c8] md:text-lg">
            {personalData.description}
          </p>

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

    </section>
  );
}

export default HeroSection;
