import Link from "next/link";
import { Bleachers } from "@/components/Bleachers";
import { Page, Section } from "@/components/Page";
import { Photo } from "@/components/Photo";
import { Shot } from "@/components/Shot";
import { ToSeats } from "@/components/ToSeats";
import { GAMES, TIME } from "@/lib/data";

export default function Home() {
  const next = GAMES.findIndex((g) => g.home), game = GAMES[next];
  return (
    <Page id="home">
      <Section name="ho">
        <Photo src="shot" phone="shot-phone" alt="A player shoots in front of the wall of old team photos" pin first />
        <Shot wide={{ path: "M854 424 C 848 340 836 262 810 196 C 768 112 650 92 560 92 C 350 96 180 300 150 652", size: 92, time: 2.4 }}
          phone={{ path: "M140 496 C 132 446 122 420 107 384 C 46 230 60 116 190 110 C 300 106 344 160 346 262", size: 54, time: 2.2 }} />
        <div className="say late"><h1>It’s up</h1><p>Saginaw County has a pro team.<span className="only-wide-text"> Come and see where this one lands.</span></p></div>
        <Link className="btn late hero-btn" href="/seats">Take your seat</Link>
      </Section>

      <Section name="nx">
        <div className="floor" />
        <svg className="num" aria-hidden="true"><text>{game.day}</text></svg>
        <Shot wide={{ path: "M300 -300 C 560 -200 770 60 776 520", size: 160 }} phone={{ path: "M120 -240 C 330 -190 346 50 346 218", size: 64 }} />
        <div className="say late"><h2 className="big">{game.against} comes to town</h2><p>{game.weekday}, {game.month} {game.day}, {TIME}, at the Norwaine D. Reed Gymnasium.</p><ToSeats className="btn" game={next}>Get tickets</ToSeats><p className="small">Sample date and opponent</p></div>
      </Section>

      <Section name="gy">
        <Photo src="huddle" phone="huddle-phone" alt="The team in a huddle under the hoop of the Norwaine D. Reed Gymnasium" pin />
        <Shot wide={{ path: "M860 -260 C 836 60 700 200 681 507", size: 30, time: 1.6 }} phone={{ path: "M372 -200 C 396 260 290 330 189 457", size: 20, time: 1.6 }} />
        <h2 className="big late">The gym is back in the game</h2>
        <div className="say late"><p>The Buena Vista Knights won six state titles before their school closed in 2013. Now the Cavalry play on their floor.</p><Link className="btn quiet" href="/club">Meet the club</Link></div>
      </Section>

      <Section name="la">
        <h2 className="big late">A thousand seats. One is yours.</h2>
        <div className="say late"><p>Yours is the gold one. Tap a blue seat to move.</p><Link className="btn" href="/seats">Take your seat</Link></div>
        <Bleachers in={{ wide: "M1800 260 C 1480 20 1060 120", phone: "M700 420 C 430 170 350 270" }} />
      </Section>
    </Page>
  );
}
