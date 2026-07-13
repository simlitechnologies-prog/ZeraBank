import {
  createRng,
  pick,
  pickWeighted,
  randomDateWithinDays,
} from "@/lib/seeded-random";
import type { AppNotification, NotificationType } from "@/types";
import { currentUser } from "./mock-users";

const TEMPLATES: Record<
  NotificationType,
  { title: string; message: string }[]
> = {
  transaction: [
    {
      title: "Zahlung abgeschlossen",
      message:
        "Ihre Zahlung von €142,50 an EDEKA wurde erfolgreich ausgeführt.",
    },
    {
      title: "Lastschrift verarbeitet",
      message: "Ihre Stromrechnung (Stadtwerke) von €86,00 wurde bezahlt.",
    },
    {
      title: "Kartenzahlung getätigt",
      message: "Kartenzahlung von €45,80 bei REWE wurde autorisiert.",
    },
  ],
  transfer: [
    {
      title: "Überweisung erhalten",
      message: "Sie haben €500,00 von Hans Schmidt erhalten.",
    },
    {
      title: "Überweisung gesendet",
      message:
        "Ihre Überweisung von €1.200,00 an Petra Müller wurde ausgeführt.",
    },
    {
      title: "Geldtransfer bestätigt",
      message: "Ihr SEPA-Transfer von €250,00 wurde erfolgreich übermittelt.",
    },
  ],
  promotion: [
    {
      title: "Mehr Zinsen auf Ihr Guthaben",
      message:
        "Übertragen Sie Geld auf Ihr Tagesgeldkonto und erhalten Sie bis zu 4,5 % p.a.",
    },
    {
      title: "Freunde werben",
      message:
        "Verdienen Sie €50 für jeden Freund, der ein Konto bei der Zera Bank eröffnet.",
    },
    {
      title: "Exklusives Angebot",
      message:
        "Testen Sie unsere Premium-Kreditkarte und profitieren Sie von 0,5 % Cashback.",
    },
  ],
  security: [
    {
      title: "Neues Gerät angemeldet",
      message:
        "Ihr Konto wurde von einem neuen Gerät in Berlin, Deutschland, aufgerufen.",
    },
    {
      title: "Passwort geändert",
      message: "Ihr Kontopasswort wurde erfolgreich aktualisiert.",
    },
    {
      title: "Sicherheitsbenachrichtigung",
      message: "Zwei-Faktor-Authentifizierung wurde für Ihr Konto aktiviert.",
    },
  ],
  loan: [
    {
      title: "Bevorstehende Darlehensrate",
      message:
        "Ihre Ratenzahlung für das Privatdarlehen von €671,45 ist in 3 Tagen fällig.",
    },
    {
      title: "Darlehensantrag genehmigt",
      message: "Ihr Autokredit-Antrag wurde genehmigt.",
    },
    {
      title: "Darlehensbestätigung",
      message: "Ihr Baufinanzierungsdarlehen wurde ausgezahlt.",
    },
  ],
  system: [
    {
      title: "Geplante Wartung",
      message:
        "Die Zera Bank führt am Sonntag um 2 Uhr eine kurze Wartung durch.",
    },
    {
      title: "App-Update verfügbar",
      message: "Version 4.2 ist mit Leistungsverbesserungen verfügbar.",
    },
    {
      title: "Systembenachrichtigung",
      message: "Ihr Online-Banking wurde aktualisiert.",
    },
  ],
};

export function generateNotifications(count = 50): AppNotification[] {
  const rng = createRng(303);
  const notifications: AppNotification[] = [];

  for (let i = 0; i < count; i++) {
    const type = pickWeighted(rng, [
      { value: "transaction" as const, weight: 30 },
      { value: "transfer" as const, weight: 20 },
      { value: "promotion" as const, weight: 15 },
      { value: "security" as const, weight: 15 },
      { value: "loan" as const, weight: 10 },
      { value: "system" as const, weight: 10 },
    ]);
    const template = pick(rng, TEMPLATES[type]);
    notifications.push({
      id: `benachrichtigung_${(i + 1).toString().padStart(3, "0")}`,
      userId: currentUser.id,
      type,
      title: template.title,
      message: template.message,
      isRead: rng() > 0.4,
      createdAt: randomDateWithinDays(rng, 60).toISOString(),
    });
  }
  return notifications.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export const mockNotifications = generateNotifications(50);

export const unreadCount = mockNotifications.filter((n) => !n.isRead).length;
