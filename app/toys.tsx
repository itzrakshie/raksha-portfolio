"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const btn = "toybtn";

export function Aegis() {
  const [mode, setMode] = useState<"bucket" | "window">("bucket");
  const [tokens, setTokens] = useState(10);
  const [log, setLog] = useState<{ id: number; ok: boolean }[]>([]);
  const [count, setCount] = useState({ ok: 0, no: 0 });
  const state = useRef({ tokens: 10, hits: [] as number[], id: 0, spam: 0 });
  useEffect(() => {
    const t = setInterval(() => {
      const s = state.current, now = Date.now();
      s.hits = s.hits.filter(h => now - h < 3000);
      s.tokens = Math.min(10, s.tokens + 0.2);
      setTokens(mode === "bucket" ? s.tokens : 10 - s.hits.length);
    }, 100);
    return () => clearInterval(t);
  }, [mode]);
  useEffect(() => () => clearInterval(state.current.spam), []);
  function send() {
    const s = state.current, now = Date.now();
    s.hits = s.hits.filter(h => now - h < 3000);
    const ok = mode === "bucket" ? s.tokens >= 1 : s.hits.length < 10;
    if (ok) { s.tokens = Math.max(0, s.tokens - 1); s.hits.push(now); }
    const id = ++s.id;
    setLog(l => [...l.slice(-39), { id, ok }]);
    setCount(c => ok ? { ...c, ok: c.ok + 1 } : { ...c, no: c.no + 1 });
    setTokens(mode === "bucket" ? s.tokens : 10 - s.hits.length);
  }
  function spam() {
    clearInterval(state.current.spam);
    let i = 0;
    state.current.spam = window.setInterval(() => { send(); if (++i >= 30) clearInterval(state.current.spam); }, 55);
  }
  return (
    <div>
      <div className="flex gap-2" role="group" aria-label="Algorithm">
        {(["bucket", "window"] as const).map(m => <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)} className={`rounded-full border-2 border-current px-3 py-1 text-sm ${mode === m ? "bg-night text-paper" : ""}`}>{m === "bucket" ? "Token bucket" : "Sliding window"}</button>)}
      </div>
      <div className="my-4 flex h-14 items-end gap-1.5" aria-label={`${Math.floor(tokens)} of 10 requests available`}>
        {Array.from({ length: 10 }, (_, i) => <span key={i} className="flex-1 rounded-full bg-night transition-all duration-150" style={{ height: i < Math.floor(tokens) ? "100%" : "14%" }} />)}
      </div>
      <div className="flex h-8 items-center gap-1 overflow-hidden" aria-hidden>
        {log.slice(-24).map(r => <motion.span key={r.id} initial={{ scale: 2.4 }} animate={{ scale: 1 }} className={`size-3 shrink-0 rounded-full border-2 border-night ${r.ok ? "bg-mint" : "bg-night"}`} />)}
      </div>
      <p className="my-3 font-semibold" aria-live="polite">{count.ok} allowed, {count.no} rejected (429)</p>
      <div className="flex flex-wrap gap-3"><button className={btn} onClick={send}>Send request</button><button className={btn} onClick={spam}>Spam 30 requests</button></div>
    </div>
  );
}

export function Helios() {
  const [pods, setPods] = useState(() => Array.from({ length: 4 }, (_, i) => ({ id: i, up: true })));
  const [msg, setMsg] = useState("All pods healthy.");
  const [spike, setSpike] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (f: () => void, ms: number) => { timers.current.push(window.setTimeout(f, ms)); };
  function kill(id: number) {
    setPods(p => p.map(x => x.id === id ? { ...x, up: false } : x));
    setMsg(`Pod ${id + 1} is down. Restarting it.`);
    later(() => { setPods(p => p.map(x => x.id === id ? { ...x, up: true } : x)); setMsg(`Pod ${id + 1} is back.`); }, 1600);
  }
  function traffic() {
    if (spike) return;
    setSpike(true); setMsg("Traffic spike. Scaling out.");
    [4, 5, 6, 7].forEach((id, i) => later(() => setPods(p => [...p, { id, up: true }]), 350 * (i + 1)));
    later(() => { setPods(p => p.slice(0, 4)); setSpike(false); setMsg("Traffic is normal. Scaled back to 4."); }, 5000);
  }
  return (
    <div>
      <ul className="grid min-h-40 grid-cols-4 content-start gap-3">
        <AnimatePresence>
          {pods.map(p => <motion.li key={p.id} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
            <button onClick={() => p.up && kill(p.id)} aria-label={p.up ? `Kill pod ${p.id + 1}` : `Pod ${p.id + 1} restarting`} className={`aspect-square w-full rounded-2xl border-2 border-night font-display text-2xl font-extrabold transition-all duration-300 ${p.up ? "bg-mint hover:rotate-6" : "rotate-45 scale-75 bg-night text-paper"}`}>{p.up ? p.id + 1 : "×"}</button>
          </motion.li>)}
        </AnimatePresence>
      </ul>
      <p className="my-3 font-semibold" aria-live="polite">{msg}</p>
      <button className={btn} onClick={traffic} disabled={spike}>Send a traffic spike</button>
    </div>
  );
}

export function SentinelCore() {
  const [plan, setPlan] = useState("Free");
  const [log, setLog] = useState<{ id: number; text: string; dup: boolean }[]>([]);
  const seen = useRef(new Set<string>()), n = useRef(0), order = useRef(1);
  const last = useRef("");
  const [has, setHas] = useState(false);
  function handle(event: string, next: string) {
    const dup = seen.current.has(event);
    seen.current.add(event); last.current = event; setHas(true);
    if (!dup) setPlan(next);
    const id = ++n.current;
    setLog(l => [{ id, dup, text: dup ? `${event} was already processed. Ignored.` : `${event} applied. Plan is now ${next}.` }, ...l].slice(0, 4));
  }
  return (
    <div>
      <p className="font-display text-5xl font-extrabold">{plan}</p>
      <p className="mb-4">current entitlement</p>
      <div className="flex flex-wrap gap-3">
        <button className={btn} onClick={() => handle(`payment #${order.current++}`, "Pro")}>Pay for Pro</button>
        <button className={btn} disabled={!has} onClick={() => handle(last.current, plan)}>Replay last event</button>
        <button className={btn} onClick={() => handle(`cancel #${order.current++}`, "Free")}>Cancel</button>
      </div>
      <ul className="mt-4 min-h-32 space-y-2 text-sm" aria-live="polite">
        {log.map(e => <motion.li key={e.id} initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className={`rounded-xl border-2 border-night px-3 py-1.5 ${e.dup ? "bg-night text-paper" : "bg-paper"}`}>{e.text}</motion.li>)}
      </ul>
    </div>
  );
}

const agents = ["Research", "Write", "Review", "Queue"];
export function Postly() {
  const [topic, setTopic] = useState("why my code works at 3 am");
  const [step, setStep] = useState(-1);
  const [done, setDone] = useState("");
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const busy = step >= 0 && step < 4;
  function run(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const t = topic.trim() || "something new";
    setDone(""); setStep(0);
    [1, 2, 3, 4].forEach(i => timers.current.push(window.setTimeout(() => { setStep(i); if (i === 4) setDone(`Draft queued: “Let’s talk about ${t}.”`); }, i * 800)));
  }
  return (
    <div>
      <form onSubmit={run} className="flex flex-wrap gap-3">
        <input aria-label="Post topic" value={topic} onChange={e => setTopic(e.target.value)} maxLength={60} className="min-w-0 flex-1 rounded-full border-2 border-night bg-paper px-4 py-2" />
        <button className={btn} disabled={busy}>Run agents</button>
      </form>
      <ol className="my-6 grid grid-cols-4 gap-2 text-center text-sm font-semibold">
        {agents.map((a, i) => <li key={a}><motion.div animate={step === i ? { y: [0, -14, 0], rotate: [0, 10, -10, 0] } : { y: 0, rotate: 0 }} transition={{ repeat: step === i ? Infinity : 0, duration: 0.6 }} className={`mx-auto mb-2 size-12 rounded-full border-2 border-night ${step > i ? "bg-night" : step === i ? "bg-sun" : "bg-paper"}`} />{a}</li>)}
      </ol>
      <p className="min-h-12 font-semibold" aria-live="polite">{done}</p>
    </div>
  );
}
