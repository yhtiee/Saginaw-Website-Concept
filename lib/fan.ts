"use client";
import { useSyncExternalStore } from "react";
import { FIRST_SEAT } from "./data";

/** What the visitor has chosen. It follows them from page to page and is gone after a reload. Nothing is sent anywhere. */
export type Fan = { name: string; seat: string; people: number; game: number; saved: boolean };
const start: Fan = { name: "Ruth", seat: FIRST_SEAT, people: 4, game: 0, saved: false };
let fan = start;
const ears = new Set<() => void>();
const hear = (f: () => void) => { ears.add(f); return () => { ears.delete(f); }; };

export const change = (next: Partial<Fan>) => { fan = { ...fan, saved: false, ...next }; ears.forEach((f) => f()); };
export const useFan = () => useSyncExternalStore(hear, () => fan, () => start);
