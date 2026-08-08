import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import GoogleMap from "@/components/GoogleMap";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get a fixed quote for courier or removals in London. Call, WhatsApp, or fill in the form and we'll confirm pricing within the hour.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="bg-ink py-20 md:py-24">
      <div className="container-page grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Reveal>
            <p className="eyebrow">Get in touch</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.02] text-paper">
              Let&apos;s get it moving.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-paper/60">
              Fill in the form and we&apos;ll confirm a fixed quote within the hour during business
              hours. For anything urgent, call or message us on WhatsApp directly.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 space-y-5">
            <ContactRow icon={Phone} label="Phone" value={siteConfig.phoneDisplay} href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} />
            <ContactRow
              icon={MessageCircle}
              label="WhatsApp"
              value="Message the team"
              href={`https://wa.me/${siteConfig.whatsapp}`}
            />
            <ContactRow icon={Mail} label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
            <ContactRow
              icon={MapPin}
              label="Depot"
              value={`${siteConfig.address.line1}, ${siteConfig.address.city} ${siteConfig.address.postcode}`}
            />
          </Reveal>

          <Reveal delay={0.15} className="mt-10 rounded-xl border border-paper/10 bg-ink-800 p-6">
            <div className="flex items-center gap-2 text-paper">
              <Clock size={16} className="text-cargo" />
              <p className="font-mono text-xs uppercase tracking-widest">Opening hours</p>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {siteConfig.hours.map((h) => (
                <li key={h.days} className="flex justify-between border-b border-paper/10 pb-2 text-paper/70">
                  <span>{h.days}</span>
                  <span className="text-paper/50">{h.time}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="mt-8">
            <GoogleMap className="h-72" />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="rounded-xl border border-paper/10 bg-ink-800 p-8 md:p-10">
          <h2 className="font-display text-2xl font-bold text-paper">Request a quote</h2>
          <p className="mt-2 text-sm text-paper/60">
            Takes about two minutes. We&apos;ll follow up by phone or email with pricing.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper/10 text-cargo">
        <Icon size={18} />
      </div>
      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-steel">{label}</p>
        <p className="text-sm font-semibold text-paper">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block transition-opacity hover:opacity-70">
        {content}
      </a>
    );
  }

  return content;
}
