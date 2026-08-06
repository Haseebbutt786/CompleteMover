import { siteConfig } from "@/lib/site-config";

export default function GoogleMap({ className = "" }: { className?: string }) {
  const query = encodeURIComponent(
    `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.postcode}`
  );

  return (
    <div className={`relative overflow-hidden rounded-xl border border-paper/10 ${className}`}>
      <iframe
        title={`${siteConfig.name} location map`}
        src={`https://www.google.com/maps?q=${query}&output=embed`}
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: 360, filter: "invert(92%) hue-rotate(180deg) brightness(0.95) contrast(0.9)" }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
