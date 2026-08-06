"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Boxes, PackageCheck, Truck, Handshake, Smile } from "lucide-react";
import Reveal from "./Reveal";

const bigItems = [
  {
    image:
      "https://images.pexels.com/photos/7218600/pexels-photo-7218600.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Two movers carefully lifting a sofa during a home removal",
    icon: Boxes,
    title: "Removals",
    description: "Full house and office moves, handled by trained crews who treat your furniture like their own.",
  },
  {
    image:
      "https://images.pexels.com/photos/14925501/pexels-photo-14925501.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "A CompleteMoveServices driver loading parcels into a delivery van",
    icon: Truck,
    title: "Van delivery",
    description: "Our own fleet, our own drivers — every job tracked live from collection to drop-off.",
  },
];

const smallItems = [
  {
    image:
      "https://images.pexels.com/photos/8069548/pexels-photo-8069548.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "A warehouse worker smiling while handling parcels",
    icon: PackageCheck,
    title: "Parcel handling",
    description: "Every parcel scanned, logged, and handled properly from depot to doorstep.",
  },
  {
    image:
      "https://images.pexels.com/photos/12725414/pexels-photo-12725414.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "A delivery driver handing a package to a customer",
    icon: Handshake,
    title: "Customer service",
    description: "Friendly, on-time, and easy to reach — real people, not a call queue.",
  },
  {
    image:
      "https://images.pexels.com/photos/13432280/pexels-photo-13432280.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "A smiling customer happily receiving her delivery at the door",
    icon: Smile,
    title: "Customer satisfaction",
    description: "4.9/5 average rating — the goal every time is a customer who'd book us again.",
  },
];

function ImageCard({
  item,
  heightClass,
}: {
  item: (typeof bigItems)[number];
  heightClass: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 250, damping: 18 }}
      className="group relative overflow-hidden rounded-2xl border border-paper/10 bg-ink-800 shadow-sm"
    >
      <div className={`relative w-full overflow-hidden ${heightClass}`}>
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
        <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-cargo text-ink shadow-lg">
          <item.icon size={18} />
        </div>
        <div className="absolute bottom-4 left-16 right-4">
          <h3 className="font-display text-lg font-bold text-paper">{item.title}</h3>
        </div>
      </div>
      <div className="p-6">
        <p className="text-sm leading-relaxed text-paper/60">{item.description}</p>
      </div>
    </motion.div>
  );
}

export default function CareShowcase() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {bigItems.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.1}>
            <ImageCard item={item} heightClass="h-80 md:h-96" />
          </Reveal>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {smallItems.map((item, i) => (
          <Reveal key={item.title} delay={0.2 + i * 0.1}>
            <ImageCard item={item} heightClass="h-64 md:h-72" />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
