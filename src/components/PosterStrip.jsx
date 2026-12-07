import Image from 'next/image';

const POSTERS = Array.from({ length: 16 }, (_, i) => `/images/posters/pv-poster-${String(i + 1).padStart(2, '0')}.webp`);

function Row({ items, reverse, hidden }) {
  return (
    <div className={`poster-row${reverse ? ' poster-row--rev' : ''}`} aria-hidden={hidden ? 'true' : undefined}>
      <div className="poster-row__track">
        {[...items, ...items].map((src, i) => (
          <Image key={`${src}-${i}`} src={src} alt="" width={337} height={499} sizes="130px" className="poster-row__img" unoptimized />
        ))}
      </div>
    </div>
  );
}

/** Two slow rows of small posters moving in opposite directions. Pauses on hover, static with reduced motion. */
export default function PosterStrip() {
  const a = POSTERS.slice(0, 8);
  const b = POSTERS.slice(8);
  return (
    <div className="poster-strip" role="img" aria-label="A sample of the movie and series posters in the Parivar IPTV VOD library">
      <Row items={a} />
      <Row items={b} reverse hidden />
    </div>
  );
}
