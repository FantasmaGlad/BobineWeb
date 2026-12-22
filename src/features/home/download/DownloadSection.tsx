import { useEffect, useRef } from "react";
import type { Locale } from "../../../routing/routes";
import { platformRows } from "../platforms";
import { RELEASE } from "../release";
import { DownloadGuide } from "./DownloadGuide";
import { PlatformChoice } from "./PlatformChoice";
import { useDetectedPlatform } from "./useDetectedPlatform";
import "./download.css";

const ROWS = platformRows(RELEASE);

const TEXT = {
  fr: { heading: "Télécharger Bobine", choice: "Choisir un système :" },
  en: { heading: "Download Bobine", choice: "Choose a system:" },
};

export function DownloadSection({ locale }: { locale: Locale }) {
  const detection = useDetectedPlatform();
  const section = useRef<HTMLElement>(null);
  const system = detection?.system;

  useEffect(() => {
    const radios = section.current?.querySelectorAll<HTMLInputElement>("input[type=radio]") ?? [];
    if (Array.from(radios).some((radio) => radio.checked)) return;
    for (const radio of radios) radio.checked = radio.value === system;
  }, [system]);

  return (
    <section ref={section} className="download" aria-labelledby="download-heading">
      <h2 id="download-heading" className="visually-hidden">
        {TEXT[locale].heading}
      </h2>
      <DownloadGuide rows={ROWS} detection={detection} locale={locale} />
      <p className="download__prompt">{TEXT[locale].choice}</p>
      {ROWS.map((row) => (
        <PlatformChoice
          key={row.id}
          row={row}
          suggested={row.id === system}
          arch={row.id === system ? detection?.arch : null}
          locale={locale}
        />
      ))}
    </section>
  );
}
