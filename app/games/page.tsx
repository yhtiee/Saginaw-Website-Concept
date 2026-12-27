import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Page, Section } from "@/components/Page";
import { Shot } from "@/components/Shot";
import { ToSeats } from "@/components/ToSeats";
import { GAMES, RIVALS, TIME } from "@/lib/data";
import ball from "@/public/img/ball.webp";

export const metadata: Metadata = { title: "Games", description: "Home games at the Norwaine D. Reed Gymnasium, and the road trips to Ohio, Indiana and Illinois." };

const AT = [["56rem", "13rem"], ["90rem", "23.2rem"], ["126rem", "33rem"]];

export default function Games() {
  return (
    <Page id="games">
      <Section name="ga">
        <div className="floor" />
        <h1 className="late">Home games land here</h1>
        <p className="up late">Road games stay in the air.<span className="only-phone-text"> Sample dates.</span></p>
        <Shot wide={{ path: "M2050 526 Q 1835 -90 1620 526 Q 1405 -90 1190 526 Q 975 -90 760 526 Q 545 -90 330 526", size: 68, time: 3.4 }}
          phone={{ path: "M66 980 Q 236 882 66 784 Q 236 686 66 588 Q 236 490 66 392 Q 236 294 66 196", size: 40, time: 3 }} />
        <ul className="games">{GAMES.map((g, i) => (
          <li key={i} className={g.home ? "home-game" : "away"} style={{ "--i": i } as CSSProperties}>
            <h2>{g.home && <b>{g.day} </b>}{g.against}</h2>
            {g.home ? <><p><span className="only-wide-text">{g.weekday}, </span>{g.month} {g.day}, {TIME}</p><ToSeats game={i}>Get tickets<span className="sr"> for {g.against}, {g.month} {g.day}</span></ToSeats></> : <p>Away, {g.month} {g.day}</p>}
          </li>
        ))}</ul>
        <p className="sample small only-wide">Sample dates and opponents</p>
      </Section>

      <Section name="rd">
        <h2 className="big late">Six rivals down the road</h2>
        <p className="lead late">The Cavalry’s group has three teams in Ohio, two in Indiana and one in Illinois.</p>
        <Shot wide={{ path: "M120 564 Q 690 -226 1260 564", also: ["M120 564 Q 340 104 560 564", "M120 564 Q 510 -76 900 564"], size: 52, time: 2.4 }}
          phone={{ path: "M34 476 Q 182 -10 330 476", also: ["M34 476 Q 82 250 130 476", "M34 476 Q 133 120 232 476"], size: 32, time: 2.4 }} />
        <div className="base" /><p className="from">Saginaw</p>
        <ul>{RIVALS.map((r, i) => (
          <li key={r.state} style={{ "--at": AT[i][0], "--at-phone": AT[i][1] } as CSSProperties}><h3>{r.state}</h3><p>{r.teams} {r.teams === 1 ? "team" : "teams"}</p><span aria-hidden="true">{Array.from({ length: r.teams }, (_, j) => <Image key={j} src={ball} alt="" sizes="50px" />)}</span></li>
        ))}</ul>
      </Section>
    </Page>
  );
}
