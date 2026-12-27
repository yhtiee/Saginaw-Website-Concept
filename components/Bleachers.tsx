"use client";
import type { CSSProperties } from "react";
import { ACROSS, FIRST_SEAT, heldForKnights, ROWS, TAKEN } from "@/lib/data";
import { change, useFan } from "@/lib/fan";
import { Shot } from "./Shot";

const read = (id: string) => ({ row: ROWS.indexOf(id[0]), seat: Number(id.slice(1)) });
export const seatName = (id: string) => `Row ${id[0]}, seat ${id.slice(1)}`;

/** Where the ball rests above a seat, in the pixels of the design. Row heights are the ones in pages.css and phone.css. */
const above = (id: string) => {
  const { row, seat } = read(id), p = Math.max(0, row - 1);
  return {
    wide: [60 * (seat - 0.5), 483 + 24 * row + 1.3 * row * (row - 1)] as const,
    phone: [(390 / 14) * (Math.min(19, Math.max(6, seat)) - 5.5), 448 + 28.5 * p + 0.3 * p * (p - 1)] as const,
  };
};
const from = above(FIRST_SEAT);

export function Bleachers({ in: come }: { in: { wide: string; phone: string } }) {
  const mine = useFan().seat, to = above(mine);
  const pick = (id: string, free: boolean) => { if (free) change({ seat: id }); };
  return (
    <>
      <div className="bl" role="group" aria-label="Pick your seat">
        {[...ROWS].map((letter, row) => (
          <div className="row" key={letter} style={{ "--r": row } as CSSProperties}>
            {Array.from({ length: ACROSS }, (_, i) => {
              const seat = i + 1, id = letter + seat, held = heldForKnights(row, seat), taken = TAKEN.includes(id), my = id === mine;
              return <button key={id} type="button" className={`seat ${held || taken ? "w" : ""} ${my ? "m" : ""}`} aria-disabled={held || taken || undefined} aria-label={`${seatName(id)}, ${my ? "yours" : held ? "held for a Buena Vista Knight" : taken ? "taken" : "free"}`} onClick={() => pick(id, !held && !taken)} />;
            })}
          </div>
        ))}
      </div>
      <Shot wide={{ path: `${come.wide} ${from.wide.join(" ")}`, size: 80 }} phone={{ path: `${come.phone} ${from.phone.join(" ")}`, size: 40 }}
        hop={{ wide: [to.wide[0] - from.wide[0], to.wide[1] - from.wide[1]], phone: [to.phone[0] - from.phone[0], to.phone[1] - from.phone[1]] }} />
    </>
  );
}
