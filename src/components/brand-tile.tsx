import Image from "next/image";
import type { Brand } from "@/content";

const purple =
  "linear-gradient(135deg, #b894e2 0 26%, transparent 26.1%), linear-gradient(225deg, #bb95e3 0 32%, transparent 32.1%), linear-gradient(315deg, #7a4cab 0 38%, transparent 38.1%), linear-gradient(160deg, #7c4fae, #a879d6)";
const lilac =
  "linear-gradient(#a59fec, #a59fec) 100% 100% / 47% 57% no-repeat, linear-gradient(#a9a3ee, #aea7f1) 0 0 / 30% 38% no-repeat, linear-gradient(150deg, #bab2f8, #b0a7f4)";
const graphite =
  "linear-gradient(135deg, #1d1d1d 0 24%, #2b2b2b 24.1% 40%, #494948 40.1% 60%, #343434 60.1% 76%, #1f1f1f 76.1%)";

function Logo({ src, alt, className }: { src: string; alt: string; className: string }) {
  return <Image src={src} alt={alt} width={600} height={400} className={`h-auto ${className}`} />;
}

const tiles: Record<Brand, { background: string; logo: React.ReactNode }> = {
  pareto: {
    background: lilac,
    logo: (
      <>
        <Logo src="/logos/pareto-mark.svg" alt="" className="w-[46%]" />
        <Logo src="/logos/pareto-word.svg" alt="Pareto AI" className="mt-[13%] w-[51%]" />
      </>
    ),
  },
  afterquery: {
    background: graphite,
    logo: (
      <>
        <Logo src="/logos/afterquery-mark.svg" alt="" className="w-[36%]" />
        <Logo src="/logos/afterquery-word.svg" alt="AfterQuery AI" className="mt-[9%] w-[66%]" />
      </>
    ),
  },
  stemotics: {
    background: purple,
    logo: (
      <>
        <Logo src="/logos/stemotics-mark.png" alt="" className="w-[62%]" />
        <Logo src="/logos/stemotics-word.png" alt="Stemotics" className="mt-[6%] w-[66%]" />
      </>
    ),
  },
  guelph: {
    background: graphite,
    logo: <Logo src="/logos/guelph.svg" alt="University of Guelph" className="w-[70%]" />,
  },
};

export function BrandTile({ brand }: { brand: Brand }) {
  const tile = tiles[brand];
  return (
    <div
      className="flex aspect-[4/5] w-full max-w-[400px] flex-col items-center justify-center overflow-hidden rounded-[10px]"
      style={{ background: tile.background }}
    >
      {tile.logo}
    </div>
  );
}
