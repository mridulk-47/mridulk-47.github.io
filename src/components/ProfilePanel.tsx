"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  BadgeCheck,
  Building2,
  Download,
  Fingerprint,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useRef, type ReactNode } from "react";
import type { SiteConfig } from "@/lib/types";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./BrandIcons";

interface ProfileLink {
  label: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
}

export function ProfilePanel({ config }: { config: SiteConfig }) {
  const cvHref = config.links.cv_pdf;

  const links: ProfileLink[] = [
    {
      label: "Email",
      href: `mailto:${config.email}`,
      icon: <Mail className="h-4 w-4" />,
    },
    ...(config.links.google_scholar
      ? [{
          label: "Google Scholar",
          href: config.links.google_scholar,
          icon: <GraduationCap className="h-4 w-4" />,
          external: true,
        }]
      : []),
    ...(config.links.orcid
      ? [{
          label: "ORCID",
          href: config.links.orcid,
          icon: <Fingerprint className="h-4 w-4" />,
          external: true,
        }]
      : []),
    ...(config.links.github
      ? [{
          label: "GitHub",
          href: config.links.github,
          icon: <GithubIcon className="h-4 w-4" />,
          external: true,
        }]
      : []),
    ...(config.links.linkedin
      ? [{
          label: "LinkedIn",
          href: config.links.linkedin,
          icon: <LinkedinIcon className="h-4 w-4" />,
          external: true,
        }]
      : []),
    ...(config.links.instagram
      ? [{
          label: "Instagram",
          href: config.links.instagram,
          icon: <InstagramIcon className="h-4 w-4" />,
          external: true,
        }]
      : []),
    ...(config.links.lab_site
      ? [{
          label: "Lab / Website",
          href: config.links.lab_site,
          icon: <BadgeCheck className="h-4 w-4" />,
          external: true,
        }]
      : []),
  ];

  return (
    <div className="flex h-full flex-col gap-6 p-6">
      {/* Headshot */}
      <motion.div
        className="overflow-hidden rounded-md border border-border bg-surface shadow-card"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={config.photo}
          alt={`Portrait of ${config.name}`}
          className="aspect-square w-full object-cover"
        />
      </motion.div>

      {/* Identity */}
      <div>
        <h1 className="font-serif text-2xl font-bold leading-tight text-primary">
          {config.name}
        </h1>
        <p className="mt-2 space-y-1 text-sm text-secondary">
          <span className="flex items-center gap-2">
            <Building2 className="h-4 w-4 shrink-0 text-accent" />
            {config.institution}
          </span>
          <span className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 shrink-0 text-accent" />
            {config.department}
          </span>
        </p>
      </div>

      {/* Contact lines */}
      <div className="space-y-1.5 text-sm text-secondary">
        <p className="flex items-center gap-2">
          <Mail className="h-4 w-4 shrink-0 text-accent" />
          <a href={`mailto:${config.email}`} className="hover:text-accent hover:underline">
            {config.email}
          </a>
        </p>
        <p className="flex items-center gap-2">
          <Phone className="h-4 w-4 shrink-0 text-accent" />
          {config.phone}
        </p>
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4 shrink-0 text-accent" />
          {config.location}
        </p>
      </div>

      {/* Profile links: icon + label, underline on hover */}
      <nav aria-label="Profiles and links" className="flex flex-col gap-0.5">
        {links.map((l) => (
          <motion.a
            key={l.label}
            href={l.href}
            {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={l.label}
            className="group flex items-center gap-3 rounded-md px-2 py-1.5 text-sm text-secondary transition-colors hover:text-primary"
            whileHover={{ x: 3 }}
            transition={{ duration: 0.18 }}
          >
            <span className="text-accent transition-colors group-hover:text-accent-strong">
              {l.icon}
            </span>
            <span className="border-b border-transparent pb-px transition-colors group-hover:border-accent group-hover:text-accent">
              {l.label}
            </span>
          </motion.a>
        ))}
      </nav>

      {/* CV */}
      {cvHref && <MagneticButton href={cvHref}>Download CV</MagneticButton>}
    </div>
  );
}

function MagneticButton({ href, children }: { href: string; children: ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 });

  return (
    <motion.a
      ref={ref}
      href={href}
      download
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="inline-flex w-fit items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white shadow-card transition-colors hover:bg-accent-strong"
    >
      <Download className="h-4 w-4" />
      {children}
    </motion.a>
  );
}
