export interface GqrProductScreenshotProps {
  /** Fallback / 1x-Pfad. */
  src: string;
  /** Optional 2x-Asset für Retina (wird als `src` genutzt, Darstellung über width/height). */
  src2x?: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

/** Großformatiger Produkt-Screenshot (Excel-Vergleich, Kernfunktionen, …). */
export function GqrProductScreenshot({ src, src2x, alt, width, height, caption }: GqrProductScreenshotProps) {
  const imgSrc = src2x ?? src;

  return (
    <figure className="gqr-product-screenshot">
      <img
        src={imgSrc}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="gqr-product-screenshot__img"
      />
      <figcaption className="gqr-product-screenshot__caption">{caption}</figcaption>
    </figure>
  );
}