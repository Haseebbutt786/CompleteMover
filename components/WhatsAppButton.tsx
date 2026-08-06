"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    `Hi ${siteConfig.shortName}, I'd like a quote for a courier / removals job.`
  );

  return (
    <motion.a
      href={`https://wa.me/${siteConfig.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.4 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-black/20"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
      <svg
        viewBox="0 0 32 32"
        width="26"
        height="26"
        fill="white"
        xmlns="http://www.w3.org/2000/svg"
        className="relative"
      >
        <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.7 4.607 1.906 6.475L4 29l7.717-1.867A11.93 11.93 0 0 0 16 27c6.628 0 12-5.373 12-12S22.629 3 16.001 3Zm0 21.75c-1.955 0-3.774-.57-5.303-1.553l-.38-.24-4.58 1.107 1.135-4.463-.248-.395A9.71 9.71 0 0 1 6.25 15c0-5.385 4.366-9.75 9.751-9.75 5.384 0 9.75 4.365 9.75 9.75s-4.366 9.75-9.75 9.75Zm5.34-7.297c-.293-.147-1.734-.856-2.003-.954-.269-.098-.464-.147-.66.147-.196.293-.757.954-.928 1.15-.171.196-.342.22-.635.073-.293-.147-1.235-.455-2.353-1.45-.87-.775-1.457-1.732-1.628-2.025-.171-.293-.018-.451.128-.598.132-.131.293-.342.44-.513.147-.171.196-.293.293-.489.098-.196.049-.367-.024-.514-.073-.147-.66-1.59-.904-2.178-.238-.572-.48-.494-.66-.503l-.562-.01c-.196 0-.514.073-.783.367-.269.293-1.026 1.003-1.026 2.446s1.051 2.837 1.198 3.033c.147.196 2.07 3.16 5.016 4.432.701.303 1.248.483 1.674.618.703.223 1.343.192 1.85.117.564-.084 1.734-.709 1.979-1.394.245-.685.245-1.272.171-1.394-.073-.122-.269-.196-.562-.343Z" />
      </svg>
    </motion.a>
  );
}
