import type { Metadata } from "next";
import Image from "next/image";
import { CallBack } from "@/components/CallBack";
import { Page, Section } from "@/components/Page";
import { Shot } from "@/components/Shot";
import big from "@/public/img/ball-big.webp";

export const metadata: Metadata = { title: "Youth", description: "Camps, training and game nights for children in Saginaw County." };

export default function Youth() {
  return (
    <Page id="youth">
      <Section name="yt">
        <Shot look="grow" wide={{ path: "M-400 440 Q -200 320 -40 236 C 200 110 640 70 1080 470", size: 660, time: 2.2 }} phone={{ path: "M700 -120 C 440 160 330 380 262 590", size: 350, time: 2.2 }}>
          {() => <Image src={big} alt="" sizes="(max-width: 899px) 90vw, 46vw" loading="eager" />}
        </Shot>
        <div className="say late"><h1>Your turn</h1><p>Eugene Seals Jr. already helps run camps and training for local kids through Pride Academy 21. Now they get a pro team to look up to.</p><a className="btn" href="#ages">Sign up a child</a></div>
      </Section>
      <Section name="yf" id="ages">
        <h2 className="big late">Which ball fits?</h2>
        <p className="lead late">Pick your child’s age. We will call you about camps and game nights.</p>
        <CallBack />
      </Section>
    </Page>
  );
}
