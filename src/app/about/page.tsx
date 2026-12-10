import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PlayStoreButton from "@/components/home/PlayStoreButton";
import Reveal from "@/components/ui/Reveal";
import { VerifiedTick } from "@/components/ui/AppMockups";
import { buildAboutJsonLd } from "@/lib/json-ld";
import { SITE_URL, SOCIAL_FACEBOOK, SOCIAL_INSTAGRAM, SOCIAL_X, SOCIAL_YOUTUBE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Vybein is an Indian social platform that helps you find people nearby who share your vibe, plan everyday activities together, and meet safely without sharing your phone number.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

const unsplash = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

const VALUES = [
  {
    icon: "🤝",
    tint: "bg-brand-light",
    title: "Real over virtual",
    body: "Vybein is built to move from chat to an actual plan — a chai, a workout, a weekend trek — not endless scrolling.",
  },
  {
    icon: "🛡️",
    tint: "bg-rose-50",
    title: "Safety first, women first",
    body: "Every safety feature is designed with women's safety as the first priority, so everyone can meet with confidence.",
  },
  {
    icon: "🔒",
    tint: "bg-blue-50",
    title: "Trusted by default",
    body: "Your mobile number and email are never shown on your public profile. Conversations stay inside the app.",
  },
  {
    icon: "🌱",
    tint: "bg-amber-50",
    title: "Respectful community",
    body: "Vybein is for friendship and activity partners. It is not a dating or matrimonial app.",
  },
];

const IS = [
  "A place to discover meetups near you and create your own",
  "Trusted one-on-one and group chat for every meetup",
  "Profiles with interests, photos and ID verification",
  "Events from verified organizers like clubs, cafes and trek groups",
  "A wallet for small join fees, with automatic refunds",
];

const IS_NOT = [
  "A dating or matrimonial app",
  "A healthcare, therapy or counselling service",
  "An organizer of meetups or events — users and organizers create them",
  "A guarantee of any personal, business or legal relationship",
];

const SAFETY = [
  { icon: "📱", title: "OTP sign-up", body: "Sign up with your mobile number. It is never shown on your public profile." },
  { icon: <VerifiedTick className="h-5 w-5" />, title: "ID verification", body: "Verified members get a blue tick, so you know who you are meeting." },
  { icon: "✅", title: "Host approval", body: "Hosts approve every join request, so groups stay comfortable." },
  { icon: "👨‍👩‍👧", title: "Share with family", body: "Send a safety link with the meetup place and time to someone you trust." },
  { icon: "🚫", title: "Block and report", body: "Block or report any profile that makes you uncomfortable." },
  { icon: "⏳", title: "Chats that expire", body: "Meetup chat messages, voice notes and photos are deleted 24 hours after the meetup time." },
  { icon: "🔞", title: "18+ only", body: "Vybein is only for adults. Date of birth is checked at sign-up." },
  { icon: "⭐", title: "Meetup feedback", body: "Share feedback after every meetup to keep the community genuine." },
];

const AUDIENCE = [
  { emoji: "🎓", title: "Students", body: "Study partners, gym buddies and weekend plans." },
  { emoji: "💼", title: "Working professionals", body: "After-work chai, networking and fitness routines." },
  { emoji: "🧳", title: "New in the city", body: "Find your first friends in a new place." },
  { emoji: "🔄", title: "Rebuilding a routine", body: "Get back to doing things you enjoy — with company." },
  { emoji: "🎪", title: "Organizers", body: "Clubs, cafes and communities reaching people nearby." },
];

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${dark ? "text-brand-light" : "text-brand"}`}>
      <span className={`h-px w-6 ${dark ? "bg-brand-light/60" : "bg-brand/50"}`} aria-hidden />
      {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd id="vybein-about-schema" data={buildAboutJsonLd()} />
      <Header />
      <main className="overflow-x-hidden">
        {/* 1. Hero */}
        <section className="hero-dark relative overflow-hidden pt-28 pb-14 text-white md:pt-36 md:pb-20">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/85 ring-1 ring-white/15">
                  <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
                  About Vybein
                </p>
                <h1 className="mt-6 font-heading text-balance text-4xl font-bold leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[4.2rem]">
                  Helping people find <span className="text-gradient-vibe">their people</span> — in real life
                </h1>
                <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/75 sm:text-xl">
                  Vybein is an Indian social platform that helps you find people nearby who share your vibe, plan everyday activities together, and meet safely — without sharing your phone number.
                </p>
                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <PlayStoreButton variant="light" />
                  <Link href="/features" className="font-semibold text-white/85 transition hover:text-white">
                    Explore features →
                  </Link>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-md">
                <div className="absolute inset-6 rounded-full bg-brand/50 blur-3xl" aria-hidden />
                <div className="relative grid grid-cols-2 gap-3">
                  <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl ring-1 ring-white/10">
                    <Image
                      src={unsplash("1511632765486-a01980e01a18")}
                      alt="A group of friends together at sunset"
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 448px"
                    />
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-3xl ring-1 ring-white/10">
                    <Image src="/home/gym-together.jpg" alt="Gym partners giving a high five" fill className="object-cover object-[70%_center]" sizes="220px" />
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-3xl ring-1 ring-white/10">
                    <Image src={unsplash("1543269865-cbf427effbad", 480)} alt="Friends chatting over coffee" fill className="object-cover" sizes="220px" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Our story */}
        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <Reveal>
                <Eyebrow>Our story</Eyebrow>
                <h2 className="mt-3 font-heading text-balance text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-slate-950 md:text-[2.85rem]">
                  We have everything — but not always the right people
                </h2>
              </Reveal>
              <Reveal delay={120} className="space-y-5 text-lg leading-relaxed text-gray-600">
                <p>
                  Phones, apps and followers are everywhere. Yet finding someone for a morning walk, an evening chai, a study session or a weekend trek is still surprisingly hard — especially in a new city, a new job, or a changed routine.
                </p>
                <p>
                  Vybein was built to fix that. Pick your vibe, see what people around you are planning, and join in — or host your own plan and let people nearby ask to join. You chat inside the app, decide together, and meet in real life.
                </p>
                <p className="font-semibold text-slate-900">
                  Alone → Together. Stress → Relief. Bored → Happy. That is the whole idea.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. Mission & values */}
        <section className="bg-brand-light/50 py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Eyebrow>Our mission</Eyebrow>
              <p className="mt-4 font-heading text-balance text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-slate-950 md:text-[2.6rem]">
                Turn <span className="text-brand">&ldquo;I wish someone would come along&rdquo;</span> into a real plan with real people nearby.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map((value, i) => (
                <Reveal key={value.title} delay={i * 90}>
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${value.tint}`} aria-hidden>
                    {value.icon}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{value.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{value.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. What Vybein is / is not */}
        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center">
              <Eyebrow>Clear and simple</Eyebrow>
              <h2 className="mt-3 font-heading text-balance text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-slate-950 md:text-[2.85rem]">
                What Vybein is — and what it is not
              </h2>
            </Reveal>
            <Reveal delay={100} className="mt-10 grid items-stretch gap-4 md:grid-cols-2">
              <div className="rounded-[2rem] bg-gradient-to-br from-brand to-brand-dark px-7 py-8 text-white shadow-[0_30px_60px_-20px_rgba(13,81,80,0.55)] md:px-9 md:py-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">Vybein is</p>
                <ul className="mt-6 space-y-4 text-base font-medium">
                  {IS.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-brand">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-2 py-6 md:px-9 md:py-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Vybein is not</p>
                <ul className="mt-6 space-y-4 text-base text-gray-600">
                  {IS_NOT.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-50 text-xs font-bold text-accent">✕</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm leading-relaxed text-gray-500">
                  Vybein provides the technology. Meetups and events are created by users and organizers, and taking part is your own choice.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. Safety */}
        <section className="relative overflow-hidden bg-slate-950 py-12 text-white md:py-16">
          <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-brand/40 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Eyebrow dark>How we keep you safe</Eyebrow>
              <h2 className="mt-3 font-heading text-balance text-3xl font-bold leading-[1.1] tracking-[-0.02em] md:text-[2.85rem]">
                Safety is built into every step
              </h2>
              <p className="mt-4 text-base text-white/70 md:text-lg">
                These tools are part of the app today — from the moment you sign up to after the meetup ends.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
              {SAFETY.map((item, i) => (
                <Reveal key={item.title} delay={(i % 4) * 80} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/[0.08] text-lg ring-1 ring-white/10" aria-hidden>
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Who it's for */}
        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Eyebrow>Who Vybein is for</Eyebrow>
              <h2 className="mt-3 font-heading text-balance text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-slate-950 md:text-[2.85rem]">
                Anyone who wants more real-life company
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {AUDIENCE.map((item, i) => (
                <Reveal key={item.title} delay={i * 80} className="text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-3xl" aria-hidden>
                    {item.emoji}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Fine print */}
        <section className="bg-brand-light/50 py-12 md:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <Eyebrow>The fine print, simply</Eyebrow>
              <h2 className="mt-3 font-heading text-balance text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-slate-950 md:text-[2.5rem]">
                Responsible by design
              </h2>
            </Reveal>
            <Reveal delay={100} className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
              {[
                {
                  title: "A digital intermediary",
                  body: "Vybein provides technical tools for social interaction. It does not create user content and does not organize offline meetups or events.",
                },
                {
                  title: "India only, 18+",
                  body: "Vybein provides its services in India, only to users who are 18 years or older.",
                },
                {
                  title: "Your data",
                  body: "Personal information is collected only for lawful and necessary purposes and is not shared with third parties without your consent.",
                },
                {
                  title: "Legal compliance",
                  body: "Vybein operates under the Information Technology Act, 2000, the IT (Intermediary Guidelines) Rules, 2011, and the IT (Reasonable Security Practices & Sensitive Personal Data or Information) Rules, 2011.",
                },
              ].map((item) => (
                <div key={item.title} className="border-t border-brand/15 pt-4">
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{item.body}</p>
                </div>
              ))}
            </Reveal>
            <Reveal delay={160} className="mt-8 rounded-2xl bg-white px-6 py-5 text-sm leading-relaxed text-gray-700 ring-1 ring-rose-100">
              <p>
                <span className="font-bold text-accent">Important: </span>
                Vybein is not a mental health, therapy or medical service. If you are experiencing self-harm thoughts or severe emotional distress, please stop using the app and seek professional help immediately.
              </p>
            </Reveal>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              {[
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/terms", label: "Terms of Service" },
                { href: "/disclaimer", label: "Disclaimer" },
                { href: "/child-safety", label: "Child Safety" },
              ].map((link) => (
                <Link key={link.href} href={link.href} className="text-brand transition hover:text-brand-dark">
                  {link.label} →
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Contact + CTA */}
        <section className="hero-dark relative overflow-hidden py-12 text-white md:py-16">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <Reveal>
                <h2 className="font-heading text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-6xl">
                  Come find <span className="text-gradient-vibe">your vibe.</span>
                </h2>
                <p className="mt-5 max-w-md text-lg text-white/75">
                  Download Vybein on Android. iOS version is coming soon.
                </p>
                <div className="mt-8">
                  <PlayStoreButton variant="light" />
                </div>
              </Reveal>
              <Reveal delay={120} className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">Write to us</p>
                  <a href="mailto:support@vybein.com" className="mt-2 block text-lg font-semibold text-white transition hover:text-brand-light">
                    support@vybein.com
                  </a>
                  <p className="mt-1 text-sm text-white/60">Or raise a support ticket from the app.</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">Office</p>
                  <p className="mt-2 text-base leading-relaxed text-white/85">
                    62, Dayal Fort, Aliganj,
                    <br />
                    Lucknow, Uttar Pradesh 226022
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">Follow us</p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {[
                      { label: "Instagram", href: SOCIAL_INSTAGRAM },
                      { label: "Facebook", href: SOCIAL_FACEBOOK },
                      { label: "YouTube", href: SOCIAL_YOUTUBE },
                      { label: "X", href: SOCIAL_X },
                    ].map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-white/[0.07] px-4 py-2 text-sm font-semibold text-white/85 ring-1 ring-white/15 transition hover:bg-white/15 hover:text-white"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
