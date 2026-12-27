import Image from "next/image";
import { ViewTransition, type ReactNode } from "react";
import { LINKS } from "@/lib/data";
import badge from "@/public/img/badge.webp";
import { Watch } from "./Watch";

/** The frame of every page. */
export function Page({ id, children }: { id: string; children: ReactNode }) {
  return (
    <ViewTransition key={id} enter="page" exit="page" default="none">
      <div className="page"><main id="main" tabIndex={-1}>{children}</main><Footer /><Watch /></div>
    </ViewTransition>
  );
}

/** One section, which is one screen. */
export const Section = ({ id, name, children }: { id?: string; name: string; children: ReactNode }) => (
  <section className={`os ${name}`} id={id}><div className="box">{children}</div></section>
);

const Out = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} target="_blank" rel="noreferrer">{children}<span className="sr"> (opens in a new tab)</span></a>;

const Footer = () => (
  <footer className="ft"><div className="in">
    <Image src={badge} alt="Saginaw County Cavalry" sizes="180px" />
    <div><p className="sign">Storm the court. Secure the victory.</p><p>Website concept by Utibeabasi Ekpenyong. This is not the official club site. Dates, opponents and prices are samples.</p></div>
    <ul><li><Out href={LINKS.instagram}>Instagram</Out></li><li><Out href={LINKS.facebook}>Facebook</Out></li></ul>
  </div></footer>
);
