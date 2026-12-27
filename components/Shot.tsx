import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import ball from "@/public/img/ball.webp";

type One = { path: string; size: number; time?: number; /** lines that are drawn without a ball */ also?: string[] };
type Props = { wide: One; phone: One; look?: "grow" | "print"; hop?: { wide: [number, number]; phone: [number, number] }; children?: (at: "wide" | "phone") => ReactNode };

/** One shot: an orange line and the ball that flies along it. Paths are in the pixels of the design, 1440 by 810 on a wide screen and
    390 by 700 on a phone. A shot that comes from outside starts far out, so its beginning never shows on a bigger window. */
export function Shot({ wide, phone, look, hop, children }: Props) {
  return (["wide", "phone"] as const).map((at) => {
    const s = at === "wide" ? wide : phone, by = hop?.[at] ?? [0, 0], moved = by[0] !== 0 || by[1] !== 0;
    const style = { width: s.size, height: s.size, offsetPath: `path("${s.path}")`, translate: hop && `${by[0]}px ${by[1]}px` } as CSSProperties;
    return (
      <div key={at} className={`air only-${at}`} style={{ "--t": `${s.time ?? 1.5}s` } as CSSProperties} aria-hidden={children ? undefined : true}>
        <svg aria-hidden="true">{[...(s.also ?? []), s.path].map((d) => <path key={d} className={moved ? "line gone" : "line"} pathLength={1} d={d} />)}</svg>
        <div className={`ball ${look ?? ""} ${hop ? "hop" : ""}`} style={style}>{children ? children(at) : <Image src={ball} alt="" sizes="180px" loading="eager" />}</div>
      </div>
    );
  });
}
