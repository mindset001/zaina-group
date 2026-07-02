type MarqueeProps = {
  items: string[];
};

export default function Marquee({ items }: MarqueeProps) {
  return (
    <div className="overflow-hidden border-y border-white/10 bg-blue-950 py-4">
      <div className="animate-marquee flex w-max gap-12">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.2em] text-white/40"
          >
            {item}
            <span className="text-orange-500">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
