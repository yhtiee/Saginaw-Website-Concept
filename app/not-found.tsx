import type { Metadata } from "next";
import Link from "next/link";
import { Page, Section } from "@/components/Page";
import { Shot } from "@/components/Shot";

export const metadata: Metadata = { title: "Air ball" };

export default function NotFound() {
  return (
    <Page id="lost"><Section name="lost">
      <Shot wide={{ path: "M-400 700 C 200 -260 900 -200 1800 700", size: 92, time: 2.4 }} phone={{ path: "M-300 700 C 60 300 200 300 700 760", size: 54, time: 2.2 }} />
      <div className="say late"><h1>Air ball</h1><p>This page is not here.</p><Link className="btn" href="/">Back to the home page</Link></div>
    </Section></Page>
  );
}
