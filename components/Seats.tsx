"use client";
import Image from "next/image";
import type { CSSProperties } from "react";
import { GAMES, MOST, PRICE } from "@/lib/data";
import { change, useFan } from "@/lib/fan";
import ball from "@/public/img/ball.webp";
import { seatName } from "./Bleachers";

const shown = (name: string) => name.trim() || "Your name";

export function NameIt() {
  const fan = useFan();
  return (
    <div className="row2">
      <div className="fm">
        <div className="field"><label htmlFor="name">Your name</label><input id="name" value={fan.name} maxLength={14} autoComplete="off" onChange={(e) => change({ name: e.target.value })} /></div>
        <a className="btn" href="#rack">Next</a>
      </div>
      <div className="plate"><span className="n">{shown(fan.name)}</span><span className="s" aria-live="polite">{seatName(fan.seat)}</span></div>
    </div>
  );
}

export function Rack() {
  const fan = useFan(), n = fan.people, seats = n === 1 ? "1 seat" : `${n} seats`, game = GAMES[fan.game];
  return (
    <>
      <div className="shelf rack" role="group" aria-label="How many are coming?">
        {Array.from({ length: MOST }, (_, i) => i + 1).map((i) => (
          <button key={i} type="button" className={i <= n ? "on" : ""} style={{ "--i": i } as CSSProperties} aria-label={i === 1 ? "1 person" : `${i} people`} aria-pressed={i === n} onClick={() => change({ people: i })}><Image src={ball} alt="" sizes="160px" /><span>{i}</span></button>
        ))}
      </div>
      <div className="sum late">
        <p className="total" aria-live="polite">{seats}, ${n * PRICE}</p>
        <p>{game.weekday}, {game.month} {game.day}, against {game.against}. Sample price, ${PRICE} a seat.</p>
        <button type="button" className={fan.saved ? "btn done" : "btn"} onClick={() => change({ saved: true })}>{fan.saved ? "Saved. See you there" : `Reserve ${seats}`}</button>
      </div>
      <div className="plate late"><span className="n">{shown(fan.name)}</span><span className="s">{seatName(fan.seat)}</span><span className="t">{n === 1 ? "Coming alone" : `With ${n - 1} more beside you`}</span></div>
    </>
  );
}
