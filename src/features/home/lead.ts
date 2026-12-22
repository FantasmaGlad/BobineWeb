import type { Locale } from "../../routing/routes";

export const HEADLINE: Record<Locale, string> = {
  en: "Bobine, video playout and club radio for gyms and studios",
  fr: "Bobine, régie vidéo et radio pour salles de sport et studios",
};

export const PITCH: Record<Locale, string> = {
  en: "Offline-first playback, member kiosk and coach console. Free of charge, with no account and no telemetry.",
  fr: "Lecture hors ligne, borne adhérents et pupitre coach. Logiciel gratuit, sans compte ni télémétrie.",
};

export const LEAD: Record<Locale, string> = {
  en: `${HEADLINE.en}. ${PITCH.en}`,
  fr: `${HEADLINE.fr}. ${PITCH.fr}`,
};
