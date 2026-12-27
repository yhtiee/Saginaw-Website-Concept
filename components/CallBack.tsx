"use client";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import ball from "@/public/img/ball.webp";

const AGES = ["Under 9", "9 to 12", "13 and up"];
type Wrong = { field: "who" | "tel"; text: string } | null;

export function CallBack() {
  const [age, setAge] = useState(1), [who, setWho] = useState(""), [tel, setTel] = useState(""), [wrong, setWrong] = useState<Wrong>(null), [done, setDone] = useState(false);
  const edit = (f: () => void) => { f(); setDone(false); setWrong(null); };
  const send = (e: FormEvent) => {
    e.preventDefault();
    const bad: Wrong = !who.trim() ? { field: "who", text: "Add your name so we know who to ask for." } : tel.replace(/\D/g, "").length < 10 ? { field: "tel", text: "Add a phone number with at least 10 digits." } : null;
    setWrong(bad); setDone(!bad);
    if (bad) document.getElementById(bad.field)?.focus();
  };
  const err = (field: string) => (wrong?.field === field ? { "aria-invalid": true, "aria-describedby": "note" } : {});
  return (
    <>
      <div className="shelf fits" role="group" aria-label="Your child’s age">
        {AGES.map((t, i) => <button key={t} type="button" className={i === age ? "on" : ""} aria-pressed={i === age} onClick={() => edit(() => setAge(i))}><Image src={ball} alt="" sizes="240px" /><span>{t}</span></button>)}
      </div>
      <form className="fm late" onSubmit={send} noValidate>
        <div className="field"><label htmlFor="who">Your name</label><input id="who" value={who} maxLength={30} autoComplete="name" {...err("who")} onChange={(e) => edit(() => setWho(e.target.value))} /></div>
        <div className="field"><label htmlFor="tel">Your phone number</label><input id="tel" type="tel" value={tel} maxLength={18} autoComplete="tel" {...err("tel")} onChange={(e) => edit(() => setTel(e.target.value))} /></div>
        <button className={done ? "btn done" : "btn"}>{done ? "Done. We will call" : "Call me back"}</button>
        <p id="note" className={wrong ? "small alert" : "small"} role="status">{wrong ? wrong.text : "This is a concept, so nothing is sent."}</p>
      </form>
    </>
  );
}
