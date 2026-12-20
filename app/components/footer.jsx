import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";

function Footer() {
  return (
    <footer className="mt-8 border-t border-white/10">
      <div className="mx-auto max-w-[76rem] px-6 py-12 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif text-3xl text-[#f4efe6]">Let&apos;s build something reliable.</p>
            <p className="mt-2 text-sm text-[#b7b0a4]">Backend Software Engineer · Salzburg, Austria</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href={`mailto:${personalData.email}`} className="text-[#d6b48a] underline-offset-4 hover:underline">Email</a>
            <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="text-[#d6b48a] underline-offset-4 hover:underline">GitHub</a>
            <a href={personalData.linkedIn} target="_blank" rel="noopener noreferrer" className="text-[#d6b48a] underline-offset-4 hover:underline">LinkedIn</a>
            <a href={personalData.resume} target="_blank" rel="noopener noreferrer" className="text-[#d6b48a] underline-offset-4 hover:underline">Resume</a>
          </div>
        </div>
        <p className="mt-10 text-xs text-[#b7b0a4]">
          © {new Date().getFullYear()} Yeabsira Dereje Alemayhu
          <span className="px-2 text-white/20">·</span>
          <Link href="/" className="hover:text-[#f4efe6]">Back to top</Link>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
