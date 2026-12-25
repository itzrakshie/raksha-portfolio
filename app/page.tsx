"use client";
import { useRef } from "react";
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Particles from "./particles";
import { Aegis, Helios, SentinelCore, Postly } from "./toys";
import { git, mail, linkedin, projects, demos, jobs, skills, wins, hobbies } from "./data";

const toys = { Aegis, Helios, SentinelCore, Postly };
const tones = { Aegis: "bg-pink", Helios: "bg-sun", SentinelCore: "bg-mint", Postly: "bg-lilac" };
const out = { target: "_blank", rel: "noreferrer" };
const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const h2 = "font-display text-5xl font-extrabold leading-[.95] sm:text-8xl";

// A band of words that slides sideways as you scroll
function Band({ words, back, className }: { words: string[]; back?: boolean; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], back ? ["-45%", "0%"] : ["0%", "-45%"]);
  return (
    <div ref={ref} className={`overflow-hidden border-y-2 border-night py-3 ${className}`}>
      <motion.ul style={{ x }} className="flex w-max gap-8 font-display text-4xl font-extrabold sm:text-6xl">
        {words.map(w => <li key={w} className="flex items-center gap-8 whitespace-nowrap">{w}<span aria-hidden className="size-4 rounded-full bg-night" /></li>)}
      </motion.ul>
    </div>
  );
}

export default function Home() {
  const stage = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const squeeze = useTransform(scrollYProgress, [0, 1], ['"wdth" 100', '"wdth" 75']);
  return (
    <MotionConfig reducedMotion="user">
      <header className="fixed inset-x-0 top-0 z-30 flex justify-center p-3">
        <nav className="flex gap-1 rounded-full border-2 border-night bg-paper p-1 text-sm font-semibold text-night shadow-[4px_4px_0_var(--color-night)]">
          {[["Me", "top"], ["Play", "work"], ["Work", "experience"], ["Life", "life"], ["Say hi", "contact"]].map(([label, id]) => <a key={id} href={`#${id}`} className="rounded-full px-3 py-1.5 hover:bg-night hover:text-paper">{label}</a>)}
        </nav>
      </header>
      <main>
        <section id="top" ref={hero} className="relative flex h-svh min-h-[600px] flex-col overflow-hidden">
          <motion.h1 style={{ fontVariationSettings: squeeze }} className="pointer-events-none absolute inset-x-0 top-[9svh] text-center font-display text-[24vw] font-extrabold leading-none text-pink select-none">Raksha</motion.h1>
          <div className="relative mx-auto mt-[9svh] min-h-0 w-full max-w-2xl flex-1"><Particles /></div>
          <div className="relative border-t-2 border-night bg-paper px-5 py-4 text-center text-night">
            <p className="font-display text-2xl font-extrabold sm:text-4xl">Engineer by profession. Curious by default.</p>
            <p className="mt-1">Tap the dots and watch them scatter.</p>
          </div>
        </section>

        <section className={`${wrap} grid gap-8 py-24 md:grid-cols-[1.3fr_1fr]`}>
          <h2 className={h2}>I break things to see how they work.</h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>I’m Raksha. I build backend and distributed systems, play with cloud infrastructure and applied AI, and occasionally turn random thoughts into actual products.</p>
            <p>I study Information Science and Engineering at Nitte Meenakshi Institute of Technology, Bangalore (CGPA 9.55/10). I’m a former president of NMIT HackLeague and Bangalore chapter coordinator for Aspire Institute.</p>
            <p className="inline-block -rotate-2 rounded-full bg-mint px-4 py-2 font-semibold text-night">Open to relevant opportunities</p>
          </div>
        </section>

        <section id="work" className="pb-24">
          <div className={`${wrap} mb-10`}>
            <h2 className={h2}>Don’t read my projects. Play them.</h2>
            <p className="mt-4 max-w-xl text-lg">These are small browser simulations of the ideas behind each one. The real code is on GitHub.</p>
          </div>
          <div className={`${wrap} space-y-10`}>
            {(Object.keys(projects) as (keyof typeof projects)[]).map((name, i) => {
              const p = projects[name], Toy = toys[name];
              return (
                <article key={name} style={{ top: `${72 + i * 10}px` }} className={`grid grid-cols-[minmax(0,1fr)] gap-8 rounded-[2rem] border-2 border-night p-5 text-night shadow-[8px_8px_0_#000] sm:p-10 lg:sticky lg:min-h-[34rem] lg:grid-cols-2 ${tones[name]}`}>
                  <div className="min-w-0">
                    <h3 className="font-display text-5xl font-extrabold sm:text-7xl">{name}</h3>
                    <p className="mt-2 text-lg font-semibold">{p.kind}</p>
                    <p className="my-4 max-w-md">{p.text}</p>
                    <ul className="flex flex-wrap gap-2 text-xs font-semibold">{p.tech.split(", ").map(t => <li key={t} className="rounded-full border-2 border-night px-2.5 py-1">{t}</li>)}</ul>
                    <div className="mt-5 flex gap-5 font-semibold underline underline-offset-4">
                      <a {...out} href={`${git}/${name.toLowerCase()}`} aria-label={`${name} on GitHub`} className="flex items-center gap-1">GitHub<ArrowUpRight size={16} aria-hidden /></a>
                      {demos[name] && <a {...out} href={demos[name]}>Live demo</a>}
                    </div>
                  </div>
                  <div className="min-w-0 rounded-3xl border-2 border-night bg-paper/60 p-5">
                    <p className="mb-4 font-display text-2xl font-extrabold">{p.dare}</p>
                    <Toy />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <div className="overflow-hidden py-8"><div className="-rotate-2 scale-105 text-night">
          <Band words={skills[0]} className="bg-pink" />
          <Band words={skills[1]} back className="bg-sun" />
          <Band words={skills[2]} className="bg-mint" />
        </div></div>

        <section id="experience" className={`${wrap} py-28`}>
          <h2 className={h2}>Where I’ve shipped.</h2>
          {jobs.map(j => <article key={j.org} className="mt-14 grid gap-6 border-t-2 border-paper/30 pt-8 md:grid-cols-2">
            <div>
              <motion.p initial={{ scale: 0.4 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", bounce: 0.6 }} className="origin-left font-display text-8xl font-extrabold text-sun sm:text-9xl">{j.big}</motion.p>
              <p className="text-xl font-semibold">{j.bigText}</p>
            </div>
            <div>
              <h3 className="font-display text-3xl font-extrabold">{j.org}</h3>
              <p className="mt-1 text-pink">{j.role}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">{j.points.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
          </article>)}
        </section>

        <section className="bg-paper py-24 text-night">
          <div className={wrap}>
            <h2 className={h2}>Trophy shelf.</h2>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2">
              {wins.map(([big, name, text], i) => <motion.li key={name} initial={{ rotate: 0, y: 60 }} whileInView={{ rotate: i % 2 ? 2 : -2, y: 0 }} whileHover={{ rotate: 0, scale: 1.03 }} viewport={{ once: true }} className={`rounded-3xl border-2 border-night p-6 shadow-[6px_6px_0_var(--color-night)] ${["bg-pink", "bg-sun", "bg-mint", "bg-lilac"][i]}`}>
                <p className="font-display text-6xl font-extrabold">{big}</p>
                <h3 className="mt-2 text-xl font-semibold">{name}</h3>
                <p className="mt-1">{text}</p>
              </motion.li>)}
            </ul>
          </div>
        </section>

        <section id="life" className={`${wrap} py-24`}>
          <h2 className={h2}>Off the clock.</h2>
          <p className="mt-4 text-lg">Drag these around. Make a mess.</p>
          <div ref={stage} className="relative mt-8 flex min-h-[26rem] flex-wrap content-center justify-center gap-4 rounded-[2rem] border-2 border-dashed border-paper/40 p-5">
            {hobbies.map((h, i) => <motion.div key={h} drag dragConstraints={stage} dragElastic={0.2} whileDrag={{ scale: 1.15, zIndex: 10 }} initial={{ rotate: [-7, 5, -3, 8, -5][i % 5] }} className={`cursor-grab touch-none rounded-full border-2 border-night px-6 py-4 font-display text-xl font-extrabold text-night select-none active:cursor-grabbing sm:text-3xl ${["bg-pink", "bg-sun", "bg-mint", "bg-lilac", "bg-paper"][i % 5]}`}>{h}</motion.div>)}
          </div>
        </section>

        <section id="contact" className="bg-pink py-24 text-center text-night">
          <div className={wrap}>
            <h2 className="font-display text-6xl font-extrabold leading-[.95] sm:text-9xl">Got a wild idea?</h2>
            <p className="mx-auto mt-6 max-w-lg text-lg">I’m always up for interesting problems, collaborations and opportunities to build something meaningful.</p>
            <a href={`mailto:${mail}`} className="mt-8 inline-block rounded-full border-2 border-night bg-night px-6 py-4 font-semibold break-all text-paper shadow-[6px_6px_0_#fff4fa] transition hover:-translate-y-1 sm:text-2xl">{mail}</a>
            <div className="mt-8 flex justify-center gap-6 font-semibold underline underline-offset-4"><a {...out} href={git}>GitHub</a><a {...out} href={linkedin}>LinkedIn</a></div>
            <p className="mt-12 text-sm">Sree Raksha S P, Bangalore, India</p>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
