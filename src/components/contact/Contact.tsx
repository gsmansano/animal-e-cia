"use client";

import { motion } from "framer-motion";
import { CLINIC_INFO } from "@/constants/clinic-info";
import { SECTION, GLOBAL } from "@/design-system/classes";
import { CONTENT } from "@/constants/content";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { PhoneIcon } from "@/components/icons";

export function Contact() {
  return (
    <section id="contato" className={SECTION.contact.wrapper}>
      <div className={GLOBAL.container}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <motion.div 
            className="space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={SECTION.contact.h2}>{CONTENT.contact.sectionTitle}</h2>
            <p className={SECTION.contact.p}>
              {CONTENT.contact.sectionSubtitle}
            </p>

            <div className="pt-2">
              <p className="flex items-center justify-center lg:justify-start gap-3 text-2xl font-bold text-slate-900 mb-6">
                <PhoneIcon className="w-6 h-6 text-green-dark" />
                {CLINIC_INFO.whatsapp.display}
              </p>
              <WhatsAppButton label={CONTENT.contact.buttonText} ariaLabel="Chame no WhatsApp" />
            </div>

            <SocialLinks
              className="pt-6 flex flex-row items-center justify-center lg:justify-start gap-8"
              linkClassName="text-slate-600 hover:text-green-dark transition-colors flex items-center gap-2"
              iconClassName="w-6 h-6"
              showHandle
            />
          </motion.div>

          <motion.div 
            className="hidden lg:flex lg:justify-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center gap-4">
              <p className="font-heading font-bold text-green-dark text-center">{CONTENT.contact.qrHelper}</p>
              <img 
                src="/images/qrcode.png" 
                alt="WhatsApp QR Code" 
                className="w-72 h-72 object-cover" 
                width="400"
                height="400"
                loading="lazy" 
                decoding="async" 
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
