import type { ReactNode } from 'react';

// Six Paths card headers: a real photo per path (Shawn 12-19: "better backgrounds, relatable"),
// navy wash at the bottom, gold frame line, and the path's icon on a small gold medallion.
const PHOTOS = [
  { src: '/brand/path-life.jpg', pos: 'object-[50%_40%]' },
  { src: '/brand/path-business.jpg', pos: 'object-[50%_30%]' },
  { src: '/transformation-bg.jpg', pos: 'object-center' },
  { src: '/brand/path-mental.jpg', pos: 'object-[50%_35%]' },
  { src: '/brand/path-physical.jpg', pos: 'object-[50%_45%]' },
  { src: '/brand/path-spiritual.jpg', pos: 'object-[50%_45%]' },
];

const PathArt = ({ index, icon, label }: { index: number; icon: ReactNode; label: string }) => {
  const p = PHOTOS[index % PHOTOS.length];
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-[#0b1220]">
      <img src={p.src} alt={`${label}`} loading="lazy" className={`absolute inset-0 w-full h-full object-cover ${p.pos} transition-transform duration-700 group-hover:scale-105`} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1220]/85 via-transparent to-transparent" />
      <div className="absolute inset-2 border border-[#c9952e]/50 pointer-events-none" />
      <div className="absolute left-4 bottom-4 w-11 h-11 rounded-full bg-[var(--gold)] text-black flex items-center justify-center shadow-[0_0_0_4px_rgba(201,162,74,.25)] [&>svg]:w-5 [&>svg]:h-5">
        {icon}
      </div>
    </div>
  );
};

export default PathArt;
