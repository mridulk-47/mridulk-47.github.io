import { Building2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { SiteConfig } from "@/lib/types";
import { ScrollReveal } from "../motion/ScrollReveal";
import { Section } from "../Section";

export function Contact({ config }: { config: SiteConfig }) {
  const whatsappHref = config.whatsapp
    ? `https://wa.me/${config.whatsapp.replace(/[^\d]/g, "")}`
    : null;

  return (
    <Section id="contact" heading="Contact">
      <ScrollReveal>
        <div className="grid gap-4 rounded-lg border border-border bg-surface p-6 shadow-card sm:grid-cols-2">
          <div className="space-y-4 text-sm">
            <p className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-secondary">
                  Email
                </span>
                <a
                  href={`mailto:${config.email}`}
                  className="text-primary hover:text-accent hover:underline"
                >
                  {config.email}
                </a>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-secondary">
                  Phone
                </span>
                {config.phone}
              </span>
            </p>
            {whatsappHref && (
              <p className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-secondary">
                    WhatsApp
                  </span>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-accent hover:underline"
                  >
                    {config.whatsapp}
                  </a>
                </span>
              </p>
            )}
          </div>
          <div className="space-y-4 text-sm">
            <p className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-secondary">
                  Institution
                </span>
                <span className="font-semibold text-primary">Current</span>
                <br />
                {config.institution}
              </span>
            </p>
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-secondary">
                  Location
                </span>
                {config.location}
              </span>
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-secondary">
          I am always happy to discuss research ideas, collaborations, and opportunities.
          Feel free to reach out anytime.
        </p>
      </ScrollReveal>
    </Section>
  );
}
