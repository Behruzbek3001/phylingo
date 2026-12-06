// The brand mark is Piko on a cream tile. src/assets/piko-mark.svg is the single source: the
// browser-tab icon (public/favicon.svg) and the app icons are generated from it by
// scripts/make-icons.cjs, so all of them always match. Imported, so it is bundled (and inlined
// into the single-file build) rather than fetched from the site root.
import BRAND_MARK from '../assets/piko-mark.svg';

export function LogoMark({ size = 34 }: { size?: number }) {
  return <img className="brand-mark" src={BRAND_MARK} width={size} height={size} alt="" aria-hidden="true" draggable={false} />;
}

export function Logo() {
  return (
    <span className="brand">
      <LogoMark />
      <span>
        Phy<em>Lingo</em>
      </span>
    </span>
  );
}
