import type { Metadata } from "next";
import { Page, Section } from "@/components/Page";
import { BigBall, Places, Sponsor, TypeIt } from "@/components/Sponsor";

export const metadata: Metadata = { title: "Sponsors", description: "Type the name of your business and see it on the game ball, on the floor and on a curtain." };

export default function Sponsors() {
  return (
    <Page id="sponsors"><Sponsor>
      <Section name="sp">
        <BigBall />
        <div className="say late"><h1>Your name here</h1><p>Type your business and see it on the game ball.</p><TypeIt /><a className="btn quiet" href="#places">See where it goes</a></div>
      </Section>
      <Section name="pl" id="places">
        <h2 className="big late">Three places for it</h2>
        <Places />
      </Section>
    </Sponsor></Page>
  );
}
