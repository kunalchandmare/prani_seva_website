import type { ReactNode } from "react";
import type { Studio } from "@/content/studio";

function Shell({
  studio,
  title,
  children,
}: {
  studio: Studio;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line px-5 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <a href="/" className="font-display text-xl text-fg no-underline">
            {studio.name}
          </a>
          <a href="/#book" className="text-sm font-medium text-primary no-underline">
            Contact
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-12">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">Prani-Seva · Berlin</p>
        <h1 className="mt-2 font-display text-5xl">{title}</h1>
        <div className="mt-8 grid gap-8 text-muted [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-fg [&_strong]:font-semibold [&_strong]:text-fg">
          {children}
        </div>
      </main>
      <footer className="border-t border-line px-5 py-8 text-sm">
        <div className="mx-auto flex max-w-3xl flex-wrap gap-4">
          <a href="/" className="text-fg no-underline">
            Home
          </a>
          <a href="/impressum" className="text-fg no-underline">
            Impressum
          </a>
          <a href="/datenschutz" className="text-fg no-underline">
            Datenschutz
          </a>
        </div>
      </footer>
    </div>
  );
}

function Address({ studio }: { studio: Studio }) {
  const address = studio.legalAddress?.trim();
  if (address) return <p>{address}</p>;
  return (
    <p>
      Eine ladungsfähige Anschrift ist hier noch nicht eingetragen. Nach § 5 DDG muss für ein geschäftsmäßiges Angebot eine zustellbare Anschrift genannt werden. Sie können sie in{" "}
      <code>studio.json</code> unter <code>legalAddress</code> eintragen.
    </p>
  );
}

export function LegalNotice({ studio }: { studio: Studio }) {
  return (
    <Shell studio={studio} title="Impressum">
      <section className="grid gap-3">
        <h2>Anbieterin</h2>
        <p>
          <strong>{studio.groomer.name}</strong>
          <br />
          {studio.name}
          <br />
          Mobile Hundepflege, {studio.city}
        </p>
        <Address studio={studio} />
      </section>
      <section className="grid gap-3">
        <h2>Kontakt</h2>
        <p>
          Telefon: <a href={`tel:${studio.phone.replace(/\s/g, "")}`}>{studio.phone}</a>
          <br />
          E-Mail: <a href={`mailto:${studio.email}`}>{studio.email}</a>
        </p>
      </section>
      <section className="grid gap-3">
        <h2>Verantwortlich für den Inhalt</h2>
        <p>
          {studio.groomer.name}, {studio.city}
        </p>
      </section>
      <section className="grid gap-3">
        <h2>Hinweis</h2>
        <p>
          Es ist kein Handelsregistereintrag und keine Umsatzsteuer-Identifikationsnummer hinterlegt. Falls eine Umsatzsteuer-ID vergeben wird, wird sie hier ergänzt.
        </p>
        <p>
          Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </section>
    </Shell>
  );
}

export function PrivacyNotice({ studio }: { studio: Studio }) {
  return (
    <Shell studio={studio} title="Datenschutz">
      <section className="grid gap-3">
        <h2>Verantwortliche</h2>
        <p>
          <strong>{studio.groomer.name}</strong>, {studio.name}, mobile Hundepflege in {studio.city}.
        </p>
        <Address studio={studio} />
        <p>
          Telefon: {studio.phone}
          <br />
          E-Mail: <a href={`mailto:${studio.email}`}>{studio.email}</a>
        </p>
      </section>
      <section className="grid gap-3">
        <h2>Anfrageformular</h2>
        <p>
          Wenn Sie eine Beratung anfragen, verarbeite ich die Angaben, die Sie senden: Name, E-Mail, Telefonnummer und, nur wenn Sie sie ausfüllen, Angaben zum Hund, zur Vorgeschichte, zu Ängsten, zur Gesundheit oder Medikation, zum gewünschten Termin und zur Bestätigung des Hinweises.
        </p>
        <p>
          Zweck ist die Beantwortung Ihrer Anfrage und eine mögliche Terminvereinbarung. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Gesundheitsangaben sind freiwillig und betreffen eine besondere Datenkategorie. Sie werden nur verarbeitet, wenn Sie sie selbst eintragen, auf Grundlage von Art. 9 Abs. 2 lit. a DSGVO.
        </p>
        <p>
          Die Nachricht wird an {studio.email} geschickt. Dafür wird der Dienst FormSubmit (FormSubmit.co) genutzt. Kommt dieser Dienst nicht zustande, öffnet Ihr eigenes E-Mail-Programm eine Nachricht an dieselbe Adresse. Die Angaben bleiben gespeichert, solange die Anfrage oder ein Termin sie braucht, und danach nur, wenn eine gesetzliche Aufbewahrung entgegensteht.
        </p>
      </section>
      <section className="grid gap-3">
        <h2>Hosting und Schriftarten</h2>
        <p>
          Die Website wird bei Vercel Inc., USA, gehostet. Beim Aufruf werden technisch nötige Verbindungsdaten verarbeitet, darunter IP-Adresse, Zeitpunkt und aufgerufene Seite. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO, der Betrieb der Website.
        </p>
        <p>
          Schriftarten werden von Google Fonts (Google Ireland Limited) geladen. Dabei kann Ihre IP-Adresse an Google übermittelt werden. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
        </p>
      </section>
      <section className="grid gap-3">
        <h2>WhatsApp und Instagram</h2>
        <p>
          Links zu WhatsApp und zu Instagram (praniseva_berlin) werden erst aktiv, wenn Sie sie anklicken. Danach gilt die Datenverarbeitung von Meta Platforms. Es werden keine Inhalte dieser Dienste auf der Seite eingebettet.
        </p>
      </section>
      <section className="grid gap-3">
        <h2>Cookies</h2>
        <p>
          Diese öffentliche Seite setzt keine Analyse- oder Werbe-Cookies. Technisch nötige Cookies können durch den Betrieb der Seite entstehen.
        </p>
      </section>
      <section className="grid gap-3">
        <h2>Ihre Rechte</h2>
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Eine Einwilligung können Sie mit Wirkung für die Zukunft widerrufen. Sie können sich bei einer Aufsichtsbehörde beschweren. Zuständig ist in Berlin die Berliner Beauftragte für Datenschutz und Informationsfreiheit, Alt-Moabit 59–61, 10555 Berlin, mailbox@datenschutz-berlin.de.
        </p>
      </section>
      <p>Stand: 10. Dezember 2026.</p>
    </Shell>
  );
}
