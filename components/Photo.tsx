/** The same rule as in phone.css. */
export const PHONE = "(max-width: 899px), (max-aspect-ratio: 11 / 10)";

type Props = { src: string; phone?: string; alt: string; /** The picture must meet the ball. See "photo pin" in pages.css. */ pin?: boolean; first?: boolean };
export function Photo({ src, phone, alt, pin, first }: Props) {
  return (
    <div className={pin ? "photo pin" : "photo"}>
      <picture>{phone && <source media={PHONE} srcSet={`/img/${phone}.webp`} />}<img src={`/img/${src}.webp`} alt={alt} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} /></picture>
    </div>
  );
}
