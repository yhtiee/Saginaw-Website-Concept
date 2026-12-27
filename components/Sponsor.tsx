"use client";
import Image from "next/image";
import { createContext, useContext, useState, type ReactNode } from "react";
import big from "@/public/img/ball-print.webp";
import { Shot } from "./Shot";

const Name = createContext<[string, (v: string) => void]>(["", () => {}]);
/** Both sections of the page show the same name. */
export function Sponsor({ children }: { children: ReactNode }) { return <Name.Provider value={useState("Tri-City Tire")}>{children}</Name.Provider>; }
const useShown = () => useContext(Name)[0].trim() || "Your business";

/** Up to three lines, about equally long. */
function lines(name: string) {
  const words = name.toUpperCase().split(/\s+/), max = Math.max(9, Math.ceil(name.length / 3), ...words.map((w) => w.length)), out: string[] = [];
  words.forEach((w) => { const last = out[out.length - 1]; if (last && `${last} ${w}`.length <= max) out[out.length - 1] = `${last} ${w}`; else out.push(w); });
  return out.slice(0, 3);
}

/** The name, set round the ball. */
function OnBall({ id }: { id: string }) {
  const name = useShown(), text = lines(name), size = Math.min(124, [700, 660, 610][text.length - 1] / (1.42 * Math.max(...text.map((t) => t.length))));
  return (
    <>
      <Image src={big} alt={`A basketball with the name ${name} on it`} sizes="(max-width: 899px) 60vw, 45vw" loading="eager" />
      <svg viewBox="0 0 900 900" aria-hidden="true">
        {text.map((t, i) => {
          const y = Math.round(462 + (i - (text.length - 1) / 2) * size * 1.3 + size * 0.3);
          return <g key={i}><path id={id + i} d={`M90 ${y - 14} Q450 ${y + 34} 810 ${y - 14}`} fill="none" /><text fontSize={size} textAnchor="middle"><textPath href={`#${id}${i}`} startOffset="50%">{t}</textPath></text></g>;
        })}
      </svg>
    </>
  );
}

export const BigBall = () => (
  <Shot look="print" wide={{ path: "M1800 420 Q 1620 166 1490 60 C 1380 -30 1080 40 1070 468", size: 600, time: 1.6 }} phone={{ path: "M700 560 C 560 260 240 190 196 356", size: 236, time: 1.6 }}>
    {(at) => <OnBall id={`${at}-line`} />}
  </Shot>
);

export function TypeIt() {
  const [name, setName] = useContext(Name);
  return <div className="field"><label htmlFor="biz">Business name</label><input id="biz" value={name} maxLength={22} autoComplete="organization" onChange={(e) => setName(e.target.value)} /></div>;
}

export function Places() {
  const name = useShown(), longest = Math.max(...name.split(/[\s-]+/).map((w) => w.length)), [done, setDone] = useState(false);
  return (
    <>
      <ul className="places">
        <li><div className="curtain"><div className="drape"><span style={{ fontSize: `${Math.min(1.38, 5.5 / longest)}em` }}>{name}</span></div></div><h3>On a curtain</h3></li>
        <li><div className="patch"><svg viewBox="0 0 600 420" aria-hidden="true"><text x="300" y="250" textAnchor="middle" fontSize={Math.min(96, 520 / (1.17 * name.length))}>{name.toUpperCase()}</text></svg></div><h3>On the floor</h3></li>
        <li><div className="print"><OnBall id="small-line" /></div><h3>On the ball</h3></li>
      </ul>
      <div className="ask late"><p>Every home game, in front of up to 1,000 people.</p><button type="button" className={done ? "btn done" : "btn"} onClick={() => setDone(true)}>{done ? "Done. We will send prices" : "Ask for prices"}</button><p className="small">This is a concept, so nothing is sent.</p></div>
    </>
  );
}
