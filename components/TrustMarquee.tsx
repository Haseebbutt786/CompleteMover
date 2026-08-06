import { ShieldCheck, Clock3, Star, MapPin, Truck, BadgeCheck } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "Fully insured" },
  { icon: MapPin, label: "Live GPS tracking" },
  { icon: Star, label: "4.9/5 rated" },
  { icon: Clock3, label: "Same-day availability" },
  { icon: Truck, label: "Own fleet, no subcontractors" },
  { icon: BadgeCheck, label: "Fixed quotes, no surprises" },
];

export default function TrustMarquee() {
  const loop = [...badges, ...badges];

  return (
    <div className="overflow-hidden border-y border-paper/10 bg-ink-800 py-4">
      <div className="flex w-max animate-marquee gap-10">
        {loop.map((b, i) => (
          <div key={`${b.label}-${i}`} className="flex shrink-0 items-center gap-2 text-paper/60">
            <b.icon size={16} className="text-cargo" />
            <span className="font-mono text-xs uppercase tracking-[0.14em] whitespace-nowrap">
              {b.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
