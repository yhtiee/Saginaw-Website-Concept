"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { change } from "@/lib/fan";

/** A link to the seats that remembers which game it was. */
export const ToSeats = ({ game, className, children }: { game: number; className?: string; children: ReactNode }) => <Link className={className} href="/seats" onClick={() => change({ game })}>{children}</Link>;
