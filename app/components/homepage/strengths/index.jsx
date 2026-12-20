import { strengths } from "@/utils/data/strengths";

function Strengths() {
  return (
    <section className="border-t border-white/10 py-14 md:py-20" aria-label="Core strengths">
      <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#d6b48a]">Core strengths</p>
      <div className="mt-8 grid gap-px bg-white/10 md:grid-cols-3">
        {strengths.map((item, i) => (
          <article key={item.title} className="card-hover bg-[#090b0a] p-7 md:p-8">
            <p className="font-serif text-3xl text-[#d6b48a]/70">0{i + 1}</p>
            <h3 className="mt-4 font-serif text-2xl text-[#f4efe6]">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#b7b0a4] md:text-base">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Strengths;
