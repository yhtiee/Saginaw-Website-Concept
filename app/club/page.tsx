import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Page, Section } from "@/components/Page";
import { Photo } from "@/components/Photo";
import { Shot } from "@/components/Shot";
import { OWNERS } from "@/lib/data";

export const metadata: Metadata = { title: "The club", description: "Eugene Seals Jr. came home to Saginaw, and the gym of the Buena Vista Knights has a team again." };

/** Stops on the owner's road, on the line of the shot: side of the label, then left and top in rem. */
const ROAD = [["Saginaw High", "l", 15.1, 42.9], ["Miami University", "l", 29, 29.1], ["Spain", "t", 51.9, 18.3], ["Macedonia", "t", 72, 16], ["Colombia", "t", 92.1, 18.1], ["Mexico", "r", 115, 27.8], ["Saginaw", "r", 126.8, 37.9]] as const;

export default function Club() {
  return (
    <Page id="club">
      <Section name="cb">
        <Photo src="huddle-strip" phone="huddle-phone" alt="The team in a huddle on the floor of the Norwaine D. Reed Gymnasium" first />
        <Shot wide={{ path: "M90 520 Q 300 160 720 160 Q 1140 160 1350 486", size: 68, time: 3.2 }} phone={{ path: "M34 470 Q 40 104 195 104 Q 350 104 356 449", size: 44, time: 2.6 }} />
        <ul className="road" aria-label="Where Eugene Seals Jr. played">{ROAD.map(([t, side, x, y]) => <li key={t} className={side} style={{ left: `${x}rem`, top: `${y}rem` }}>{t}</li>)}</ul>
        <div className="say late"><h1>He came home</h1>
          <p className="only-wide">Eugene Seals Jr. left Saginaw High for college in Ohio, then played pro ball around the world. Now he owns the team, in his own town.</p>
          <p className="only-phone">Eugene Seals Jr. left Saginaw High for college in Ohio, then played in Spain, Macedonia, Colombia and Mexico. Now he owns the team.</p></div>
      </Section>

      <Section name="sx">
        <Photo src="wall" alt="The gym wall, covered in black and white photos of Buena Vista players" /><div className="floor" />
        <Shot wide={{ path: "M-420 -60 C -100 -220 130 60 170 490 Q 278 -50 386 490 Q 494 20 602 490 Q 710 90 818 490 Q 926 150 1034 490 Q 1142 206 1250 490", size: 60, time: 3.4 }}
          phone={{ path: "M-300 -60 C -90 -90 22 60 34 314 Q 66 54 98 314 Q 130 94 162 314 Q 194 126 226 314 Q 258 154 290 314 Q 322 178 354 314", size: 32, time: 3.4 }} />
        <ul className="count" aria-hidden="true">{[1, 2, 3, 4, 5, 6].map((n, i) => <li key={n} style={{ "--i": i } as CSSProperties}>{n}</li>)}</ul>
        <h2 className="big late">Six bounces,<br />six state titles</h2>
        <p className="lead late">The Buena Vista Knights won them all before their school closed in 2013. We hold the white V in the bleachers for them.</p>
      </Section>

      <Section name="ow">
        <h2 className="big late">Three owners, one ball</h2>
        <Shot wide={{ path: "M1050 206 C 1250 204 1240 350 900 360 C 470 372 290 400 330 470 C 370 560 900 520 1090 622", size: 68, time: 2.6 }}
          phone={{ path: "M350 196 C 372 280 330 304 200 306 C 60 308 30 366 44 410 C 60 470 318 420 322 508", size: 40, time: 2.6 }} />
        <ul>{OWNERS.map((o) => <li key={o.name}><h3>{o.name}</h3><p>{o.about}</p></li>)}</ul>
        <Link className="btn late" href="/seats">Take your seat</Link>
      </Section>
    </Page>
  );
}
