"use client";

import Image from "next/image";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { useTranslation } from "react-i18next";
import MotionFade from "@/components/motion/MotionFade";
import Section from "@/components/ui/Section";
import { additionalCertifications, aiCertification, cloudCertification, education, professionalCourses } from "@/data/portfolio";

const primaryCertifications = [aiCertification, cloudCertification];

export default function CertificationsSection() {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage?.startsWith("en") ? "en-US" : "es-AR";
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const fullDateFormatter = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <Section id="certifications">
      <h2 className="mb-9 flex items-baseline gap-4 font-mono text-section text-ink">
        <span className="shrink-0 text-base tabular-nums text-accent md:text-xl">05.</span>
        <span className="min-w-0">{t("certifications.title")}</span>
      </h2>

      <MotionFade className="grid gap-5 md:grid-cols-2">
        {primaryCertifications.map((certification) => (
          <article key={certification.name} className="flex h-full min-w-0 flex-col items-center rounded-card border border-line bg-panel px-6 py-8 text-center sm:px-8">
            <div className="relative size-32 shrink-0 sm:size-40">
              <Image
                src={certification.badge}
                alt={t("certifications.badgeAlt", { name: certification.name })}
                fill
                sizes="(min-width: 640px) 160px, 128px"
                className="object-contain"
              />
            </div>
            <h3 className="mt-6 font-mono text-xl font-bold leading-snug text-ink md:text-2xl">
              {certification.name}
            </h3>
            <p className="mt-2 text-sm text-muted">{certification.issuer}</p>
            <p className="mt-4 flex items-start justify-center gap-2 text-sm text-muted">
              <BadgeCheck className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <span>
                {t("certifications.earned")}{" "}
                <time dateTime={certification.earnedOn}>
                  {certification.earnedOn.length === 10
                    ? fullDateFormatter.format(new Date(`${certification.earnedOn}T12:00:00Z`))
                    : dateFormatter.format(new Date(`${certification.earnedOn}-01T12:00:00Z`))}
                </time>
              </span>
            </p>
            <a
              href={certification.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex min-h-11 items-center gap-2 rounded pt-4 font-mono text-sm font-bold text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              aria-label={t("certifications.credentialLabel", { name: certification.name })}
            >
              {t("certifications.viewCredential")}
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </article>
        ))}
      </MotionFade>

      <div className="mt-10">
        <h3 className="mb-3 font-mono text-base font-bold text-ink">{t("certifications.otherTitle")}</h3>
        <ul className="divide-y divide-line border-b border-line">
          {additionalCertifications.map((certification) => (
            <li key={certification.name} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <div className="flex min-w-0 items-center gap-4">
                <div className="min-w-0">
                  <h4 className="text-base font-medium leading-relaxed text-ink">{certification.name}</h4>
                  <p className="mt-1 text-sm text-muted">{certification.issuer}</p>
                  {certification.credentialUrl && (
                    <a
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      aria-label={t("certifications.credentialLabel", { name: certification.name })}
                    >
                      {t("certifications.viewCredential")}
                      <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  )}
                </div>
              </div>
              <time dateTime={certification.earnedOn} className="shrink-0 font-mono text-xs text-muted">
                {certification.earnedOn.length === 7
                  ? dateFormatter.format(new Date(`${certification.earnedOn}-01T12:00:00Z`))
                  : certification.earnedOn}
              </time>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <h3 className="mb-3 font-mono text-base font-bold text-ink">{t("certifications.educationTitle")}</h3>
        <ul className="divide-y divide-line border-b border-line">
          {education.map((item) => (
            <li key={item.key} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <div className="min-w-0">
                <h4 className="text-base font-medium leading-relaxed text-ink">{t(`certifications.education.${item.key}`)}</h4>
                <p className="mt-1 text-sm text-muted">{item.institution}</p>
              </div>
              <span className="shrink-0 font-mono text-xs text-muted">{item.period}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <h3 className="mb-3 font-mono text-base font-bold text-ink">{t("certifications.coursesTitle")}</h3>
        <ul className="divide-y divide-line">
          {professionalCourses.map((course) => (
            <li key={course.name} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <div className="min-w-0">
                <h4 className="text-base font-medium leading-relaxed text-ink">{course.name}</h4>
                <p className="mt-1 text-sm text-muted">{course.issuer}</p>
              </div>
              <time dateTime={course.completedOn} className="shrink-0 font-mono text-xs text-muted">
                {dateFormatter.format(new Date(`${course.completedOn}-01T12:00:00Z`))}
              </time>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
