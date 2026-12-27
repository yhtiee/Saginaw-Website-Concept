"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { GAMES, PAGES, TIME } from "@/lib/data";
import { change } from "@/lib/fan";
import badge from "@/public/img/badge.webp";
import ball from "@/public/img/ball.webp";

const next = GAMES.findIndex((g) => g.home);

export function Header() {
  const here = usePathname(), [open, setOpen] = useState(false), button = useRef<HTMLButtonElement>(null);
  const at = PAGES.findIndex((p) => here === `/${p.id}`), close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const page = document.querySelector<HTMLElement>(".page"), root = document.documentElement, wide = matchMedia("(min-width: 900px) and (min-aspect-ratio: 11 / 10)");
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    const grown = () => setOpen(false);
    root.style.overflow = "hidden";
    if (page) page.inert = true;
    document.addEventListener("keydown", esc);
    wide.addEventListener("change", grown);
    return () => { root.style.overflow = ""; if (page) page.inert = false; document.removeEventListener("keydown", esc); wide.removeEventListener("change", grown); };
  }, [open]);

  // In the open menu the ball drops from the button to the page you are on. On the home page it lands on the floor.
  const y = 126 + at * 72, path = at < 0 ? "M361 64 C 392 230 386 360 318 463" : `M361 64 C 392 ${64 + (y - 64) * 0.4} 386 ${64 + (y - 64) * 0.8} 338 ${y}`, size = at < 0 ? 94 : 44;
  const game = GAMES[next];
  return (
    <header className={`hd ${here === "/" ? "arc" : ""} ${open ? "open" : ""}`}>
      <Link className="home" href="/" aria-label="Saginaw County Cavalry, home" onClick={close}><Image src={badge} alt="" sizes="180px" loading="eager" /></Link>
      <button ref={button} type="button" className="mb" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close the menu" : "Menu"} onClick={() => setOpen(!open)}><i /><i /><i /><Image src={ball} alt="" sizes="40px" /></button>
      <nav id="menu" aria-label="Main"><ul>
        {PAGES.map((p, i) => <li key={p.id}><Link href={`/${p.id}`} aria-current={i === at ? "page" : undefined} onClick={close}>{p.name}</Link></li>)}
      </ul></nav>
      {open && (
        <div className="more">
          <p><b>{game.against}, {game.month} {game.day}</b>Next home game, {TIME}. Sample date.</p>
          {here === "/seats" ? <Link className="btn" href="/games" onClick={close}>See all games</Link> : <Link className="btn" href="/seats" onClick={() => { change({ game: next }); close(); }}>Get tickets</Link>}
        </div>
      )}
      {open && (
        <div className="air only-phone" style={{ "--t": ".8s" } as CSSProperties} aria-hidden="true">
          <svg><path className="line" pathLength={1} d={path} /></svg>
          <div className="ball" style={{ width: size, height: size, offsetPath: `path("${path}")` }}><Image src={ball} alt="" sizes="100px" loading="eager" /></div>
        </div>
      )}
    </header>
  );
}
