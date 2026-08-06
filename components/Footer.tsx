import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink-800 text-paper">
      <div className="container-page grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
            {siteConfig.tagline} — same-day courier and full-service removals across Dagenham,
            East London and beyond, built on precision routing and real accountability.
          </p>
          <div className="mt-6 flex gap-4">
            <a href={siteConfig.social.facebook} aria-label="Facebook" className="text-paper/50 hover:text-cargo">
              <Facebook size={18} />
            </a>
            <a href={siteConfig.social.instagram} aria-label="Instagram" className="text-paper/50 hover:text-cargo">
              <Instagram size={18} />
            </a>
            <a href={siteConfig.social.linkedin} aria-label="LinkedIn" className="text-paper/50 hover:text-cargo">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div>
          <p className="label-tag text-paper/40">Navigate</p>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Services", "/services"],
              ["Pricing", "/pricing"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-paper/70 transition-colors hover:text-cargo">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label-tag text-paper/40">Services</p>
          <ul className="mt-4 space-y-3 text-sm text-paper/70">
            <li>Same-day courier</li>
            <li>House removals</li>
            <li>Office &amp; commercial moves</li>
            <li>Man &amp; van</li>
            <li>Storage &amp; packing</li>
          </ul>
        </div>

        <div>
          <p className="label-tag text-paper/40">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-paper/70">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-cargo" />
              <span>
                {siteConfig.address.line1}, {siteConfig.address.line2}
                <br />
                {siteConfig.address.city}, {siteConfig.address.postcode}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="shrink-0 text-cargo" />
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-cargo">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="shrink-0 text-cargo" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-cargo">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-paper/40 md:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-widest">Registered in England &amp; Wales</p>
        </div>
      </div>
    </footer>
  );
}
