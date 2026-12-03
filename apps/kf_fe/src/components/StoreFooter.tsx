"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { StorefrontFloatingActions } from "@/components/StorefrontFloatingActions";
import { useSiteSettings } from "@/hooks/useSiteSettings";

type SocialName = "facebook" | "instagram" | "youtube";

const defaultFooterDescription =
  "Korea Fashion mang đến các lựa chọn thời trang Hàn Quốc tối giản, dễ phối và phù hợp cho lịch trình hằng ngày.";

export function StoreFooter() {
  const { settings } = useSiteSettings();
  const description = getVietnameseDescription(settings.footerAbout || settings.siteDescription);

  return (
    <>
      <footer className="bg-stone-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-8 px-4 py-10 sm:px-6 lg:px-8">
          <section className="max-w-md">
            <h2 className="text-lg font-semibold">{settings.siteName}</h2>
            <p className="mt-3 text-sm leading-6 text-white/70">{description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {settings.facebookUrl ? <SocialLink href={settings.facebookUrl} label="Facebook" name="facebook" /> : null}
              {settings.instagramUrl ? <SocialLink href={settings.instagramUrl} label="Instagram" name="instagram" /> : null}
              {settings.youtubeUrl ? <SocialLink href={settings.youtubeUrl} label="Youtube" name="youtube" /> : null}
            </div>
          </section>
          <nav aria-label="Thông tin cửa hàng" className="grid content-start gap-2 text-sm text-white/75">
            <Link href="/policies" className="link-hover w-fit hover:text-white">Nội quy &amp; chính sách</Link>
            <Link href="/contact" className="link-hover w-fit hover:text-white">Liên hệ</Link>
          </nav>
          <address className="grid content-start gap-2 text-sm not-italic text-white/75">
            {settings.hotline && <span className="flex items-center gap-2"><Phone aria-hidden className="h-4 w-4" />{settings.hotline}</span>}
            {settings.email && <span className="flex items-center gap-2"><Mail aria-hidden className="h-4 w-4" />{settings.email}</span>}
            {settings.address && <span className="flex items-center gap-2"><MapPin aria-hidden className="h-4 w-4" />{settings.address}</span>}
          </address>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>© {new Date().getFullYear()} {settings.siteName}. All rights reserved.</p>
            <p>Designed for Korean everyday wear.</p>
          </div>
        </div>
      </footer>
      <StorefrontFloatingActions />
    </>
  );
}

function SocialLink({ href, label, name }: { href: string; label: string; name: SocialName }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="icon-hover flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/75 hover:bg-white hover:text-stone-950"
    >
      <SocialIcon name={name} className="h-4 w-4" />
    </a>
  );
}

function SocialIcon({ className, name }: { className?: string; name: SocialName }) {
  if (name === "facebook") {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M14.2 8.3V6.9c0-.7.5-.9 1-.9h2.1V2.4L14.4 2c-3.2 0-4.9 1.9-4.9 5.3v1H6.4v4h3.1V22h4.1v-9.7h3.1l.5-4h-3z" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.8h.01" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5a3 3 0 0 0-2.1 2.1A31 31 0 0 0 2 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22 12a31 31 0 0 0-.4-4.8zM10 15.3V8.7l5.7 3.3z" />
    </svg>
  );
}

function getVietnameseDescription(value?: string) {
  if (!value?.trim()) {
    return defaultFooterDescription;
  }

  return /[à-ỹÀ-ỸđĐ]/.test(value) ? value : defaultFooterDescription;
}
