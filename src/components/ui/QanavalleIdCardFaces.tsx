import type { Language } from '@/types';

const CHARACTER_SRC = `${import.meta.env.BASE_URL}assets/posters/id-card-character.webp`;

interface CardFaceProps {
  lang: Language;
}

export function QanavalleCardFront({ lang }: CardFaceProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-end overflow-hidden bg-[#9E1022] text-[#F4F0E8]">
      {/* Halftone & radial depth matching Qanavalle poster identity */}
      <div
        aria-hidden="true"
        className="poster-halftone-light pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,#D71935_0%,#9E1022_62%,#540610_100%)] opacity-85"
      />

      {/* Deadpool close-up character filling edge-to-edge left & right inside card */}
      <div className="pointer-events-none relative z-10 flex flex-1 items-end justify-center overflow-hidden pt-7">
        <div
          aria-hidden="true"
          className="absolute inset-x-2 bottom-0 top-6 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(17,17,17,0.55)_0%,transparent_70%)] blur-md"
        />
        <img
          src={CHARACTER_SRC}
          alt="Qanavalle ID Card character making a heart gesture"
          width={736}
          height={725}
          draggable={false}
          className="relative z-10 h-auto max-h-full w-full object-contain object-bottom drop-shadow-[0_10px_18px_rgba(17,17,17,0.85)]"
        />
      </div>

      {/* Bottom credential bar */}
      <div className="relative z-20 flex items-center justify-between border-t-2 border-[#111111] bg-[#111111] px-3 py-2 text-[#F4F0E8]">
        <div>
          <div className="font-poster text-sm leading-none tracking-wide text-[#F5E900] uppercase">
            QANAVALLE STUDIO
          </div>
          <div className="mt-0.5 font-mono text-[7px] font-bold tracking-[0.16em] text-[#F4F0E8]/75 uppercase">
            {lang === 'id' ? 'PENGALAMAN DIGITAL' : 'DIGITAL EXPERIENCES'}
          </div>
        </div>
        <span className="inline-flex h-6 w-6 items-center justify-center border border-[#F5E900] bg-[#D71935] font-poster text-xs text-[#F5E900]">
          Q
        </span>
      </div>
    </div>
  );
}

export function QanavalleCardBack({ lang }: CardFaceProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F4F0E8] p-3.5 text-[#111111]">
      <div
        aria-hidden="true"
        className="poster-halftone pointer-events-none absolute inset-0 opacity-30"
      />

      {/* Top brand block */}
      <div className="relative z-10 pt-5">
        <div className="flex items-center justify-between border-b-2 border-[#111111] pb-2">
          <span className="inline-flex h-7 w-7 items-center justify-center border-2 border-[#111111] bg-[#9E1022] font-poster text-base text-[#F5E900]">
            Q
          </span>
          <span className="bg-[#111111] px-2 py-0.5 font-mono text-[8px] font-bold tracking-[0.16em] text-[#F5E900] uppercase">
            OFFICIAL PASS
          </span>
        </div>

        <div className="mt-3 font-poster text-3xl leading-[0.88] text-[#111111] uppercase">
          QANAVALLE
        </div>
        <div className="mt-1 font-mono text-[8px] font-bold tracking-[0.16em] text-[#9E1022] uppercase">
          {lang === 'id' ? 'STUDIO KREATIF DIGITAL' : 'DIGITAL CREATIVE STUDIO'}
        </div>
      </div>

      {/* Center manifesto note */}
      <div className="relative z-10 border-l-4 border-[#9E1022] bg-[#111111]/5 px-2.5 py-2">
        <p className="font-mono text-[8px] font-bold leading-relaxed tracking-wider text-[#111111] uppercase">
          {lang === 'id'
            ? 'IDEAS. DIBUAT NYATA. DESAIN EKSPERIMENTAL & WEB INTERAKTIF.'
            : 'IDEAS. MADE VISIBLE. EXPERIMENTAL DESIGN & INTERACTIVE WEB.'}
        </p>
      </div>

      {/* Footer contact & barcode */}
      <div className="relative z-10 border-t-2 border-[#111111] pt-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="font-mono text-[7px] font-bold tracking-widest text-[#858585] uppercase">
              WHATSAPP
            </div>
            <div className="font-mono text-[9px] font-bold text-[#111111]">
              +62 813-8697-9137
            </div>
          </div>
          <div aria-hidden="true" className="h-5 w-16 poster-barcode text-[#111111]" />
        </div>
      </div>
    </div>
  );
}
