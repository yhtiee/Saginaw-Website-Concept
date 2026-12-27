import type { Metadata } from "next";
import { Bleachers } from "@/components/Bleachers";
import { Page, Section } from "@/components/Page";
import { NameIt, Rack } from "@/components/Seats";

export const metadata: Metadata = { title: "Seats", description: "Pick your seat in the blue bleachers and say how many are coming." };

export default function Seats() {
  return (
    <Page id="seats">
      <Section name="se">
        <div className="tk late"><h1>It’s good</h1><p>Pick where you will be sitting. The white V is held for the Knights<span className="only-wide-text"> who played here</span>.</p><NameIt /></div>
        <Bleachers in={{ wide: "M1800 300 C 1400 -20 1070 130", phone: "M700 300 C 420 30 350 110" }} />
      </Section>
      <Section name="rk" id="rack">
        <h2 className="big late">How many are coming?</h2>
        <Rack />
      </Section>
    </Page>
  );
}
