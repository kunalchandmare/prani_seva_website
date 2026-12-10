import { useState } from "react";
import {
  Clock3,
  HandHeart,
  Leaf,
  Menu,
  PawPrint,
  ShieldCheck,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { safeWebUrl, type Studio } from "@/content/studio";

const links = [
  { href: "#about", label: "About" },
  { href: "#approach", label: "Approach" },
  { href: "#services", label: "Services" },
  { href: "#rescue", label: "Rescue dogs" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

const principles = [
  "Every dog is treated as an individual.",
  "Grooming is adapted to the dog’s comfort level.",
  "Dogs are given time to settle into the environment.",
  "Consent and cooperation are encouraged wherever possible.",
  "The groomer watches for signs of fear, stress, pain, fatigue, or sensory overload.",
  "Breaks are offered when needed.",
  "The goal is not to force a complete groom at any cost.",
  "If a dog becomes overwhelmed, the session can be paused or stopped.",
  "Owners receive honest feedback and practical suggestions for future visits.",
];

const grooming = [
  "Gentle bathing",
  "Brushing and coat care",
  "De-shedding",
  "Nail care",
  "Ear cleaning where appropriate",
  "Hygiene trims",
  "Breed-appropriate grooming",
  "Senior and sensitive-dog grooming",
  "Puppy introduction sessions",
  "Rescue and shelter-dog support",
];

const journey = [
  "Complete a short consultation form.",
  "Discuss the dog’s history, health, sensitivities, and grooming experience.",
  "Attend a calm introductory appointment.",
  "Allow the dog time to settle.",
  "Begin only with care the dog can tolerate.",
  "Receive an update and recommendations after the session.",
];

const ethics = [
  "No unnecessary force",
  "No rushing",
  "No shame or blame",
  "No punishment",
  "No promise of instant comfort",
  "Clear communication with owners",
  "Respect for veterinary advice",
  "Referral when a concern is outside grooming",
  "Safe handling and hygienic practice",
  "Individual assessment before each session",
];

const faqs = [
  [
    "What happens if my dog becomes frightened?",
    "We pause. The groomer watches body language and will slow down, offer a break, change the plan, or stop. We will not push through fear to finish a groom. You will hear what we noticed and what we suggest next.",
  ],
  [
    "Can I stay with my dog during the appointment?",
    "Often, yes, if it helps your dog and the space allows it. We agree this beforehand. Some dogs settle better with their person nearby; others do better with a quiet handover.",
  ],
  [
    "Do you groom dogs with rescue or trauma backgrounds?",
    "Yes. Rescue and shelter dogs are especially welcome. We plan extra time, predictability, and a gradual introduction. Fear is treated as information, not something to override.",
  ],
  [
    "What if my dog cannot complete the full groom?",
    "That is acceptable. We complete only what the dog can tolerate and book a shorter follow-up if needed. Progress is more important than perfection.",
  ],
  [
    "Can my dog have a short introductory visit first?",
    "Yes. An introduction can be mostly meeting, exploring, treats, and familiar smells. Sometimes the most successful first appointment is one where very little grooming happens.",
  ],
  [
    "Do you use restraints?",
    "We do not use force or punishment. Handling stays as light and cooperative as possible. If a dog cannot be cared for safely without pressure they are not ready for, we stop and replan.",
  ],
  [
    "Is Reiki a medical treatment?",
    "No. Reiki does not diagnose, treat, or replace veterinary care. It is offered as a complementary relaxation and wellbeing practice. It may support relaxation. It is not a cure.",
  ],
  [
    "Is animal communication veterinary or behavioural advice?",
    "No. Sessions support reflection and connection. They are not a substitute for veterinary, behavioural, or training advice, and they do not claim diagnoses or guaranteed answers.",
  ],
  [
    "What should I bring to the first appointment?",
    "A usual lead or harness, a familiar treat, any relevant veterinary notes, and a short history of grooming, health, and triggers. A blanket is welcome if it helps your dog settle.",
  ],
  [
    "Can you work with my dog’s veterinarian or behaviour professional?",
    "Yes. With your consent we can share what happened in the session and follow their guidance. We refer on when something is outside grooming.",
  ],
  [
    "What happens if my dog has severe matting?",
    "We assess comfort, skin, and movement first. Severe matting can hide pain. We will not force a cosmetic groom. If clipping or veterinary care is the kinder option, we say so and only proceed with what the dog can tolerate.",
  ],
  [
    "Do you groom elderly dogs or dogs with health conditions?",
    "Yes, with a slower plan and the health notes you share before booking. Grooming does not replace veterinary treatment. If a dog is unwell or in pain, we postpone and suggest you speak with your vet.",
  ],
];

export function HomePage({ studio }: { studio: Studio }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [mailOpened, setMailOpened] = useState(false);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <div className="border-b border-line bg-primary text-primary-fg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-2 text-sm">
          <p>{studio.announcement}</p>
          <p>{studio.motto}</p>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="flex items-center gap-3 text-fg no-underline">
            <span className="grid size-11 place-items-center rounded-card bg-soft text-primary">
              <PawPrint aria-hidden="true" className="size-5" />
            </span>
            <span>
              <span className="block font-display text-xl leading-none">{studio.name}</span>
              <span className="text-xs tracking-wide text-muted">{studio.eyebrow}</span>
            </span>
          </a>
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-fg no-underline">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#book"
              className="hidden rounded-control bg-accent px-4 py-3 text-sm font-semibold text-accent-fg no-underline sm:inline-flex"
            >
              Book a consultation
            </a>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-control border border-line bg-surface lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
              <span className="sr-only">Menu</span>
            </button>
          </div>
        </div>
        {open ? (
          <nav id="mobile-nav" className="border-t border-line px-5 py-4 lg:hidden" aria-label="Mobile">
            <div className="grid gap-3">
              {links.map((link) => (
                <a key={link.href} href={link.href} className="py-1 text-fg no-underline" onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              ))}
              <a href="#book" className="rounded-control bg-accent px-4 py-3 text-center font-semibold text-accent-fg no-underline" onClick={() => setOpen(false)}>
                Book a gentle consultation
              </a>
            </div>
          </nav>
        ) : null}
      </header>

      <main id="main">
        <section id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">Ethical dog grooming in Berlin</p>
            <h1 className="mt-3 font-display text-5xl leading-tight text-fg md:text-6xl">
              Gentle grooming for dogs who need patience, trust, and understanding.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              We provide ethical, anti-stress dog grooming and holistic wellbeing services designed around each individual dog. Rescue dogs, nervous dogs, senior dogs, and sensitive dogs are always welcome.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#book" className="rounded-control bg-accent px-5 py-3 font-semibold text-accent-fg no-underline">
                Book a gentle consultation
              </a>
              <a href="#services" className="rounded-control border border-primary px-5 py-3 font-semibold text-primary no-underline">
                Explore our services
              </a>
            </div>
            <p className="mt-6 rounded-card border border-line bg-surface px-4 py-3 font-medium">
              Your dog’s emotional safety matters as much as their physical care.
            </p>
          </div>
          <figure className="overflow-hidden rounded-card bg-soft shadow-sm">
            <img
              src={studio.images.hero.src}
              alt={studio.images.hero.alt}
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]"
            />
          </figure>
        </section>

        <section className="border-y border-line bg-surface" aria-label="How sessions are held">
          <ul className="mx-auto grid max-w-6xl gap-4 px-5 py-6 sm:grid-cols-2 lg:grid-cols-4">
            <li className="flex items-center gap-3 font-medium">
              <ShieldCheck aria-hidden="true" className="size-5 text-primary" />
              No unnecessary force
            </li>
            <li className="flex items-center gap-3 font-medium">
              <Clock3 aria-hidden="true" className="size-5 text-primary" />
              Breaks when needed
            </li>
            <li className="flex items-center gap-3 font-medium">
              <HandHeart aria-hidden="true" className="size-5 text-primary" />
              Rescue dogs welcome
            </li>
            <li className="flex items-center gap-3 font-medium">
              <Leaf aria-hidden="true" className="size-5 text-primary" />
              Progress over perfection
            </li>
          </ul>
        </section>

        <section id="about" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-[minmax(0,0.85fr)_1.15fr] lg:py-24">
          <figure className="overflow-hidden rounded-card bg-soft">
            <img
              src={studio.groomer.photo.src}
              alt={studio.groomer.photo.alt}
              className="aspect-[3/4] w-full object-cover"
            />
            {studio.groomer.isPlaceholder ? (
              <figcaption className="border-t border-line bg-surface px-4 py-3 text-sm text-muted">
                Placeholder portrait. Replace it with your own photo.
              </figcaption>
            ) : null}
          </figure>
          <div>
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">About me</p>
            <h2 className="mt-2 font-display text-4xl leading-tight md:text-5xl">{studio.groomer.name}</h2>
            <p className="mt-2 font-medium text-primary">{studio.groomer.role}</p>
            {studio.groomer.isPlaceholder ? (
              <p className="mt-4 text-sm font-semibold tracking-widest text-accent uppercase">Placeholder introduction</p>
            ) : null}
            {studio.groomer.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section id="approach" className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">About the approach</p>
            <h2 className="mt-2 font-display text-4xl leading-tight md:text-5xl">A different kind of grooming experience</h2>
            <p className="mt-4 text-muted">
              Grooming is not only about appearance. It is about helping each dog feel safe, respected, and understood, while you get clear communication and reassurance.
            </p>
            <p className="mt-3 text-muted">
              We use a patient, individualised approach instead of rushing dogs through a fixed routine. A dog may need several short visits before a full session feels possible.
            </p>
            <figure className="mt-6 overflow-hidden rounded-card">
              <img src={studio.images.calm.src} alt={studio.images.calm.alt} className="aspect-[5/3] w-full object-cover" />
            </figure>
          </div>
          <div>
            <ol className="grid gap-3">
              {principles.map((item, index) => (
                <li key={item} className="flex gap-4 rounded-card border border-line bg-surface px-4 py-3">
                  <span className="font-display text-xl text-primary">{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 font-display text-3xl text-primary">Progress is more important than perfection.</p>
          </div>
        </section>

        <section id="services" className="bg-soft py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">Services</p>
            <h2 className="mt-2 max-w-2xl font-display text-4xl leading-tight md:text-5xl">Care that follows the dog, not the clock</h2>
            <p className="mt-4 max-w-2xl text-muted">
              Low-stress dog grooming and complementary wellbeing, at the dog’s pace. Nothing here replaces veterinary or behavioural care.
            </p>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <article className="rounded-card border border-line bg-surface p-6 lg:row-span-2">
                <p className="text-sm font-semibold text-primary">Grooming</p>
                <h3 className="mt-1 font-display text-3xl">Ethical dog grooming</h3>
                <p className="mt-3 text-muted">
                  Each session is adapted to the dog’s coat, health, age, history, body language, and emotional needs.
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {grooming.map((item) => (
                    <li key={item} className="rounded-control bg-bg px-3 py-2 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="rounded-card border border-line bg-surface p-6">
                <p className="text-sm font-semibold text-primary">First visit</p>
                <h3 className="mt-1 font-display text-2xl">First visit and decompression session</h3>
                <p className="mt-3 text-muted">
                  The first visit may simply involve meeting the groomer, exploring the space, receiving treats, and becoming familiar with the sounds and smells.
                </p>
                <p className="mt-3 font-display text-xl text-primary">
                  Sometimes the most successful first appointment is one where very little grooming happens.
                </p>
              </article>
              <article className="rounded-card border border-line bg-surface p-6">
                <p className="text-sm font-semibold text-primary">Complementary</p>
                <h3 className="mt-1 font-display text-2xl">Reiki for dogs in Berlin</h3>
                <p className="mt-3 text-muted">
                  Animal Reiki sessions offer a quiet, peaceful space where your dog can rest and choose how much interaction they want. The session is gentle, non-invasive, and guided by the dog’s comfort and body language.
                </p>
                <p className="mt-3 rounded-card bg-bg px-4 py-3 text-sm text-muted">
                  Reiki does not diagnose, treat, or replace veterinary care. It is offered as a complementary relaxation and wellbeing practice.
                </p>
              </article>
              <article className="rounded-card border border-line bg-surface p-6">
                <p className="text-sm font-semibold text-primary">Complementary</p>
                <h3 className="mt-1 font-display text-2xl">Animal communication</h3>
                <p className="mt-3 text-muted">
                  Animal communication sessions are intended to support reflection, connection, and a deeper understanding of your relationship with your dog. They are not a substitute for veterinary, behavioural, or training advice.
                </p>
                <p className="mt-3 text-muted">This service does not claim to provide medical diagnoses or guaranteed answers.</p>
              </article>
              <article className="rounded-card border border-line bg-primary p-6 text-primary-fg">
                <p className="text-sm font-semibold">Package</p>
                <h3 className="mt-1 font-display text-3xl">The Gentle Start Package</h3>
                <p className="mt-3">An optional package combining grooming preparation, calming support, Reiki, and an owner consultation.</p>
                <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  {[
                    "A pre-visit conversation with the owner",
                    "A calm introduction to the grooming environment",
                    "A personalised grooming or care plan",
                    "Optional Reiki relaxation time",
                    "Practical home-care recommendations",
                    "A follow-up message after the appointment",
                  ].map((item) => (
                    <li key={item} className="rounded-control bg-soft px-3 py-2 text-fg">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="rescue" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">Rescue dog grooming</p>
            <h2 className="mt-2 font-display text-4xl leading-tight md:text-5xl">A safe first step for rescue dogs</h2>
            <p className="mt-4 text-muted">
              Dogs coming from shelters or difficult backgrounds may need extra time, predictability, and patience. Newly adopted dogs, dogs who have never been groomed, and dogs who react strongly to handling are welcome.
            </p>
            <p className="mt-3 text-muted">
              That includes dogs who are fearful of handling, nervous around strangers, sensitive to sounds, dryers, clippers, or touch, or who have experienced neglect, matting, or inconsistent care.
            </p>
            <p className="mt-4 font-display text-2xl text-primary">
              We never judge a dog for being afraid. Fear is communication, and we respond with patience.
            </p>
            <ol className="mt-6 grid gap-3">
              {[
                ["Meet and understand", "Learn about the dog’s history, triggers, preferences, and current needs."],
                ["Build trust", "Allow the dog to explore and become comfortable without pressure."],
                ["Groom gradually", "Introduce grooming in small, manageable steps."],
              ].map(([title, body], index) => (
                <li key={title} className="rounded-card border border-line bg-surface px-4 py-3">
                  <p className="font-semibold">
                    {index + 1}. {title}
                  </p>
                  <p className="text-muted">{body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-muted">
              You will always know what happened during the session, what your dog managed comfortably, and what we recommend next.
            </p>
          </div>
          <figure className="overflow-hidden rounded-card">
            <img src={studio.images.rescue.src} alt={studio.images.rescue.alt} className="aspect-[4/5] w-full object-cover" />
          </figure>
        </section>

        <section id="expect" className="border-y border-line bg-surface py-16 lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold tracking-widest text-primary uppercase">What to expect</p>
              <h2 className="mt-2 font-display text-4xl leading-tight">A clear, unhurried path</h2>
              <p className="mt-4 text-muted">
                Owners may stay nearby when that helps the dog and the space allows it. Communication stays transparent from the first form to the note after the visit.
              </p>
              <ol className="mt-6 grid gap-3">
                {journey.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-control bg-primary font-semibold text-primary-fg">
                      {index + 1}
                    </span>
                    <span className="pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="overflow-hidden rounded-card">
              <img src={studio.images.hands.src} alt={studio.images.hands.alt} className="h-full min-h-80 w-full object-cover" />
            </figure>
          </div>
        </section>

        <section id="ethics" className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">Ethical standards and safety</p>
          <h2 className="mt-2 font-display text-4xl leading-tight">Care built on respect</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ethics.map((item) => (
              <li key={item} className="rounded-card bg-soft px-4 py-3 font-medium">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl rounded-card border border-line bg-surface px-4 py-4 text-muted">
            Grooming and complementary wellbeing services do not replace veterinary diagnosis, treatment, medication, or qualified behaviour support. If your dog is in pain, unwell, or showing serious behavioural concerns, please consult your veterinarian or an appropriately qualified professional.
          </p>
        </section>

        <section id="pricing" className="bg-soft py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">Pricing</p>
            <h2 className="mt-2 font-display text-4xl">Prices by weight and coat</h2>
            {studio.prices.map((section) => (
              <div key={section.groups[0]?.title ?? "prices"} className="mt-8">
                {section.heading ? <h3 className="font-display text-3xl">{section.heading}</h3> : null}
                <div className={section.heading ? "mt-4 grid gap-4 lg:grid-cols-2" : "grid gap-4 lg:grid-cols-2"}>
                  {section.groups.map((group) => (
                    <div key={group.title} className="overflow-hidden rounded-card border border-line bg-surface">
                      <h4 className="px-5 py-4 font-medium">{group.title}</h4>
                      <dl className="divide-y divide-line border-t border-line">
                        {group.rows.map((row) => (
                          <div key={row.label} className="flex items-baseline justify-between gap-4 px-5 py-3">
                            <dt className="text-muted">{row.label}</dt>
                            <dd className="font-display text-xl text-accent">{row.amount}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <p className="mt-6 max-w-3xl text-muted">
              Prices follow weight and coat type. Knots, coat condition, and the time a dog needs can change the visit. A clear estimate is given before booking.
            </p>
          </div>
        </section>

        <section id="stories" className="mx-auto max-w-6xl px-5 py-16">
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">Testimonials</p>
          <h2 className="mt-2 font-display text-4xl">
            {studio.testimonials.some((item) => item.isPlaceholder)
              ? "Placeholder voices, until real reviews replace them"
              : "From the people who visit"}
          </h2>
          {studio.testimonials.some((item) => item.isPlaceholder) ? (
            <p className="mt-3 max-w-2xl text-muted">
              These examples show tone only. They are not genuine customer reviews and do not claim medical recovery or behavioural change.
            </p>
          ) : null}
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {studio.testimonials.map((item) => (
              <blockquote key={item.quote} className="rounded-card border border-line bg-surface p-5">
                {item.isPlaceholder ? (
                  <p className="text-xs font-semibold tracking-widest text-accent uppercase">Placeholder</p>
                ) : null}
                <p className="mt-3 font-display text-xl leading-snug">“{item.quote}”</p>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-3xl px-5 py-16">
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">Questions</p>
          <h2 className="mt-2 font-display text-4xl">Frequently asked questions</h2>
          <div className="mt-6 grid gap-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="rounded-card border border-line bg-surface px-4 py-3">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-3 text-muted">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="book" className="bg-soft py-16 lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <p className="text-sm font-semibold tracking-widest text-primary uppercase">Contact and booking</p>
              <h2 className="mt-2 font-display text-4xl leading-tight">Let’s create a calmer grooming experience together.</h2>
              <dl className="mt-6 grid gap-3 text-sm">
                <div>
                  <dt className="font-semibold">Location</dt>
                  <dd className="text-muted">{studio.location}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Opening hours</dt>
                  <dd className="text-muted">{studio.hours}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Email</dt>
                  <dd>
                    <a href={`mailto:${studio.email}`}>{studio.email}</a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">Telephone</dt>
                  <dd className="flex flex-wrap items-center gap-2 text-muted">
                    <a href={`tel:${studio.phone.replace(/\s/g, "")}`}>{studio.phone}</a>
                    {studio.phoneIsPlaceholder ? " (placeholder)" : ""}
                    <ContactMarks studio={studio} />
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-sm text-muted">
                {studio.accessibility} {studio.cancellation}
              </p>
              <p className="mt-4 text-sm text-muted">
                If your dog is in pain or this is an emergency, contact a veterinarian first. This form is not an emergency service.
                {safeWebUrl(studio.instagram) ? (
                  <>
                    {" "}
                    <a href={safeWebUrl(studio.instagram)}>praniseva_berlin</a>
                  </>
                ) : null}
              </p>
            </div>
            <div className="lg:col-span-3">
              {sent ? (
                <p role="status" tabIndex={-1} className="rounded-card bg-surface px-5 py-8 text-lg">
                  {mailOpened
                    ? `Your email app has a message ready for ${studio.email}. Press send there and it will arrive in the inbox.`
                    : `Thank you. Your request has been sent to ${studio.email}. We will reply with the next step and a clear estimate before anything is booked.`}
                </p>
              ) : (
                <form
                  className="grid gap-4 rounded-card border border-line bg-surface p-5"
                  onSubmit={async (event) => {
                    event.preventDefault();
                    const form = event.currentTarget;
                    if (!form.checkValidity()) {
                      form.reportValidity();
                      return;
                    }
                    const data = new FormData(form);
                    const field = (name: string) => String(data.get(name) ?? "").trim();
                    const owner = field("owner");
                    const lines = [
                      `Owner: ${owner}`,
                      `Email: ${field("email")}`,
                      `Telephone: ${field("phone")}`,
                      `Dog: ${field("dog")}`,
                      `Age and breed: ${field("agebreed")}`,
                      `Rescue or shelter: ${field("rescue")}`,
                      `Previous grooming: ${field("history")}`,
                      `Fears or triggers: ${field("triggers")}`,
                      `Health: ${field("health")}`,
                      `Support needed: ${field("support")}`,
                      `Preferred date: ${field("date")}`,
                      `Understood limits: ${data.get("understood") ? "Yes" : "No"}`,
                    ];
                    const openMail = () => {
                      const subject = encodeURIComponent(`Consultation request from ${owner}`);
                      const body = encodeURIComponent(lines.filter((line) => !line.endsWith(": ")).join("\n"));
                      window.location.href = `mailto:${studio.email}?subject=${subject}&body=${body}`;
                      setMailOpened(true);
                      setSent(true);
                    };
                    setSending(true);
                    setSendError("");
                    try {
                      const response = await fetch(
                        `https://formsubmit.co/ajax/${encodeURIComponent(studio.email)}`,
                        {
                          method: "POST",
                          headers: { "Content-Type": "application/json", Accept: "application/json" },
                          body: JSON.stringify({
                            _subject: `Consultation request from ${owner}`,
                            _template: "table",
                            _captcha: "false",
                            _replyto: field("email"),
                            owner,
                            email: field("email"),
                            telephone: field("phone"),
                            dog: field("dog"),
                            age_and_breed: field("agebreed"),
                            rescue_or_shelter: field("rescue"),
                            previous_grooming: field("history"),
                            fears_or_triggers: field("triggers"),
                            health: field("health"),
                            support_needed: field("support"),
                            preferred_date: field("date"),
                            understood_limits: data.get("understood") ? "Yes" : "No",
                          }),
                          signal: AbortSignal.timeout(8000),
                        },
                      );
                      const result = (await response.json().catch(() => null)) as { success?: string; message?: string } | null;
                      if (!response.ok || String(result?.success) === "false") {
                        openMail();
                        return;
                      }
                      setSent(true);
                    } catch {
                      openMail();
                    } finally {
                      setSending(false);
                    }
                  }}
                >
                  <h3 className="font-display text-3xl">Request a gentle consultation</h3>
                  <Field label="Owner name" name="owner" required autoComplete="name" />
                  <Field label="Email address" name="email" type="email" required autoComplete="email" />
                  <Field label="Telephone number" name="phone" type="tel" required autoComplete="tel" />
                  <Field label="Dog’s name" name="dog" />
                  <Field label="Dog’s age and breed or type" name="agebreed" />
                  <label className="grid gap-1 text-sm font-semibold">
                    Rescue or shelter background
                    <select name="rescue" className="rounded-control border border-line bg-bg px-3 py-3 font-normal text-fg">
                      <option>Not sure yet</option>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </label>
                  <Field label="Previous grooming experience" name="history" multiline />
                  <Field label="Known fears or triggers" name="triggers" multiline />
                  <Field label="Health conditions or medication" name="health" multiline />
                  <Field label="What support is needed?" name="support" multiline />
                  <Field label="Preferred appointment date" name="date" type="date" />
                  <label className="flex items-start gap-3 text-sm">
                    <input type="checkbox" name="understood" className="mt-1 size-4" />
                    <span>
                      I understand grooming and complementary sessions do not replace veterinary or qualified behaviour care, and that a session may be paused if my dog becomes overwhelmed.
                    </span>
                  </label>
                  {sendError ? <p className="text-sm text-accent">{sendError}</p> : null}
                  <button type="submit" disabled={sending} className="rounded-control bg-accent px-5 py-3 font-semibold text-accent-fg disabled:opacity-60">
                    {sending ? "Sending…" : "Request a gentle consultation"}
                  </button>
                  <p className="text-sm text-muted">
                    Details of how this form uses your information are in the{" "}
                    <a href="/datenschutz">Datenschutz</a> notice.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line px-5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="#top" className="flex items-center gap-3 text-fg no-underline">
            <span className="grid size-11 place-items-center rounded-card bg-soft text-primary">
              <PawPrint aria-hidden="true" className="size-5" />
            </span>
            <span>
              <span className="block font-display text-xl leading-none">{studio.name}</span>
              <span className="text-xs tracking-wide text-muted">{studio.footer}</span>
            </span>
          </a>
          <ContactMarks studio={studio} showLabels />
        </div>
        <div className="mx-auto mt-4 flex max-w-6xl gap-4 text-sm">
          <a href="/impressum" className="text-muted no-underline">
            Impressum
          </a>
          <a href="/datenschutz" className="text-muted no-underline">
            Datenschutz
          </a>
        </div>
      </footer>
    </div>
  );
}

function ContactMarks({ studio, showLabels = false }: { studio: Studio; showLabels?: boolean }) {
  const whatsapp = `https://wa.me/${studio.phone.replace(/\D/g, "")}`;
  const instagram = safeWebUrl(studio.instagram);
  const mark = "grid size-9 place-items-center rounded-full border border-line bg-surface text-primary no-underline";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <a href={whatsapp} className={cn(mark, showLabels && "flex h-9 w-auto gap-2 px-3")} aria-label="WhatsApp" target="_blank" rel="noreferrer">
        <WhatsAppIcon />
        {showLabels ? <span className="text-sm font-medium text-fg">WhatsApp</span> : null}
      </a>
      {instagram ? (
        <a href={instagram} className={cn(mark, showLabels && "flex h-9 w-auto gap-2 px-3")} aria-label="Instagram praniseva_berlin" target="_blank" rel="noreferrer">
          <InstagramIcon />
          {showLabels ? <span className="text-sm font-medium text-fg">praniseva_berlin</span> : null}
        </a>
      ) : null}
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.92c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.12.1-1.81-.11-.41-.13-.95-.31-1.63-.61-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.26.64-.38.86-.38h.62c.2 0 .46-.07.72.55.27.64.93 2.22 1.01 2.38.08.16.13.35.03.56-.1.21-.15.34-.3.52-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.65-.08.17-.2.76-.88.96-1.18.2-.3.41-.25.68-.15.28.1 1.75.82 2.05.97.3.15.5.22.57.34.08.13.08.73-.16 1.41z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 1.8H7A2.2 2.2 0 0 0 4.8 7v10A2.2 2.2 0 0 0 7 19.2h10a2.2 2.2 0 0 0 2.2-2.2V7A2.2 2.2 0 0 0 17 4.8zM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 1.6A2.2 2.2 0 1 0 14.2 12 2.2 2.2 0 0 0 12 9.8zM17.35 6.4a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
    </svg>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  multiline,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  multiline?: boolean;
}) {
  const className = "rounded-control border border-line bg-bg px-3 py-3 font-normal text-fg";
  return (
    <label className="grid gap-1 text-sm font-semibold">
      {label}
      {multiline ? (
        <textarea name={name} required={required} className={cn(className, "min-h-24")} />
      ) : (
        <input name={name} type={type} required={required} autoComplete={autoComplete} className={className} />
      )}
    </label>
  );
}
