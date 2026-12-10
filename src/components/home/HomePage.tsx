import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_FAQ_ITEMS } from "@/lib/site-faq";
import { HOME_FAQ_COUNT } from "@/lib/json-ld";
import HomeFaqAccordion from "@/components/home/HomeFaqAccordion";
import HomeHeroActions from "@/components/home/HomeHeroActions";
import PlayStoreButton from "@/components/home/PlayStoreButton";
import TrackedDownloadLink from "@/components/home/TrackedDownloadLink";
import HeroAppTabs from "@/components/home/HeroAppTabs";
import FeatureShowcase from "@/components/home/FeatureShowcase";
import Reveal from "@/components/ui/Reveal";
import {
  AvatarStack,
  CreateEventMock,
  ProfileMock,
  SafetyShareMock,
  VerifiedTick,
} from "@/components/ui/AppMockups";
import { HOW_IT_WORKS_STEPS } from "@/lib/app-features";

const HOME_GYM_TOGETHER = "/home/gym-together.jpg";
const HOME_ACTIVITIES_NEAR_YOU = "/home/activities-near-you.jpg";

const unsplash = (id: string, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

const ACTIVITY_TAGS = [
  "🏋️ Gym",
  "🧘 Yoga",
  "☕ Chai",
  "🍽️ Dinner",
  "🛍️ Shopping",
  "✈️ Travel",
  "🎉 Parties",
  "📚 Study",
  "🚀 Startups",
  "🥾 Treks",
  "🎬 Movies",
  "🏏 Cricket",
];

/* Categories mirror the app's home screen (vybein-app/lib/view/Home/home_view.dart). */
const APP_CATEGORIES = [
  { emoji: "☕", title: "Food, Chai & Hangouts", body: "Chai breaks, dinners, cafes", image: unsplash("1528605248644-14dd04022da1", 1000) },
  { emoji: "🏃", title: "Sports & Fitness", body: "Gym, running, yoga, cricket", image: unsplash("1517836357463-d25dfeac3438") },
  { emoji: "✈️", title: "Travel & Trails", body: "Weekend trips, treks, outings", image: unsplash("1469854523086-cc02fe5d8800") },
  { emoji: "🎨", title: "Entertainment & Art", body: "Movies, music, art, hobbies", image: unsplash("1501281668745-f7f57925c3b4") },
  { emoji: "💼", title: "Business & Networking", body: "Startups, co-working, careers", image: unsplash("1540575467063-178a50c2df87") },
  { emoji: "🌱", title: "Faith & Community", body: "Satsang, volunteering, seva", image: unsplash("1559027615-cd4628902d4a") },
];

const TRANSFORMATIONS = [
  { from: "Alone", to: "Together" },
  { from: "Stress", to: "Relief" },
  { from: "Bored", to: "Happy" },
];

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  dark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-xl"}>
      <p
        className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
          dark ? "text-brand-light" : "text-brand"
        }`}
      >
        <span className={`h-px w-6 ${dark ? "bg-brand-light/60" : "bg-brand/50"}`} aria-hidden />
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-heading text-balance text-3xl font-bold leading-[1.1] tracking-[-0.02em] md:text-[2.85rem] ${
          dark ? "text-white" : "text-slate-950"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-pretty text-base leading-relaxed md:text-lg ${dark ? "text-white/75" : "text-gray-600"}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Header />

      <main className="overflow-x-hidden">
        {/* 1. Hero — One app, two worlds (personal + organizer, same download) */}
        <section className="hero-dark relative overflow-hidden pt-28 pb-16 text-white md:pt-36 md:pb-24" id="top">
          <div className="pointer-events-none absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full bg-brand/45 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -right-24 bottom-0 h-[32rem] w-[32rem] rounded-full bg-amber-400/10 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
              <div>
                <div className="flex items-center gap-3">
                  <Image
                    src="/logo.png"
                    alt=""
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-xl shadow-lg shadow-black/25 ring-1 ring-white/20"
                    priority
                  />
                  <p className="font-heading text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">Vybein</p>
                </div>
                <h1 className="mt-7 font-heading text-balance text-[2.8rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-[4.4rem]">
                  One app.
                  <br />
                  <span className="relative inline-block">
                    <span className="text-gradient-vibe">Two worlds.</span>
                    <svg
                      className="absolute -bottom-2 left-0 h-3 w-full text-accent"
                      viewBox="0 0 200 12"
                      preserveAspectRatio="none"
                      aria-hidden
                    >
                      <path d="M2 9c40-6 110-8 196-3" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    </svg>
                  </span>
                </h1>
                <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/75 sm:text-xl">
                  Meet people nearby for gym, chai and everyday plans — or host verified events for your cafe, shop or community.
                </p>
                <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/85">
                  <span className="inline-flex items-center gap-2">
                    <span className="text-brand-light" aria-hidden>✦</span>
                    Personal vibe
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="text-amber-300" aria-hidden>✦</span>
                    Business / organizer
                  </span>
                  <span className="inline-flex items-center gap-2 text-white/55">
                    Same download
                  </span>
                </div>
                <HomeHeroActions tone="dark" />
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <div className="flex items-center gap-3">
                    <AvatarStack names={["Aisha K", "Rohan M", "Neha S", "Vikram P"]} size="h-9 w-9 text-[11px]" />
                    <p className="text-sm leading-snug text-white/70">
                      <span className="font-semibold text-white">Android is live.</span> iOS coming soon.
                    </p>
                  </div>
                  <Link href="#organizers" className="text-sm font-semibold text-brand-light transition hover:text-white">
                    Hosting on Vybein →
                  </Link>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:justify-self-end">
                <div className="absolute inset-x-6 top-10 bottom-28 rounded-full bg-brand/55 blur-3xl" aria-hidden />
                <div className="relative">
                  <HeroAppTabs />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Coral activity marquee */}
        <section className="bg-accent py-4 text-white" aria-label="Popular activities">
          <div className="mask-fade-x overflow-hidden">
            <div className="animate-marquee flex w-max items-center gap-10 text-base font-bold tracking-wide">
              {[...ACTIVITY_TAGS, ...ACTIVITY_TAGS].map((tag, i) => (
                <span key={`${tag}-${i}`} className="inline-flex items-center gap-10 whitespace-nowrap">
                  {tag}
                  <span className="h-1.5 w-1.5 rounded-full bg-white/50" aria-hidden />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Categories — photo bento */}
        <section className="bg-white py-12 md:py-16" id="solution">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <SectionHeading align="left" eyebrow="Find your vibe" title={<>Whatever your vibe, <span className="text-brand">don&apos;t do it alone</span></>} />
              <p className="max-w-sm text-base text-gray-600 md:text-right">
                Six everyday categories inside the app, so you can quickly spot plans happening near you.
              </p>
            </Reveal>
            <div className="mt-10 grid auto-rows-[170px] grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[210px] lg:grid-cols-3">
              {APP_CATEGORIES.map((cat, i) => (
                <Reveal
                  key={cat.title}
                  delay={i * 70}
                  className={`group relative overflow-hidden rounded-3xl ${
                    i === 0 ? "col-span-2 lg:row-span-2" : i === APP_CATEGORIES.length - 1 ? "col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes={i === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 50vw, 33vw"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" aria-hidden />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-lg backdrop-blur" aria-hidden>
                      {cat.emoji}
                    </span>
                    <h3 className={`mt-2.5 font-bold leading-tight ${i === 0 ? "text-2xl md:text-3xl" : "text-base md:text-lg"}`}>{cat.title}</h3>
                    <p className={`mt-1 text-white/75 ${i === 0 ? "text-base" : "text-xs md:text-sm"}`}>{cat.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Why we exist — light teal band */}
        <section className="bg-brand-light/50 py-12 md:py-16" id="purpose">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal className="relative">
                <div className="relative aspect-[4/3.2] overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-25px_rgba(13,81,80,0.45)]">
                  <Image
                    src={HOME_GYM_TOGETHER}
                    alt="Two gym partners giving a high five after a workout"
                    fill
                    className="object-cover object-[70%_center]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden />
                  <p className="absolute bottom-5 left-6 text-2xl font-bold text-white md:text-3xl">Talk. Laugh. Connect.</p>
                </div>
                <div className="absolute -bottom-8 -right-3 hidden w-40 overflow-hidden rounded-2xl ring-[6px] ring-[#eef6f5] sm:block md:w-52">
                  <div className="relative aspect-square">
                    <Image src={unsplash("1529156069898-49953e39b3ac", 480)} alt="Friends laughing together outdoors" fill className="object-cover" sizes="208px" />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <SectionHeading
                  align="left"
                  eyebrow="Why we exist"
                  title="We have everything — but not always the right people"
                  subtitle="Vybein helps you find people who match your vibe for everyday life. Share your stress, plan your routine, and feel lighter together."
                />
                <div className="mt-8 space-y-3">
                  {TRANSFORMATIONS.map((t) => (
                    <div key={t.from} className="flex items-center gap-4 font-heading text-2xl font-bold md:text-3xl">
                      <span className="w-28 text-gray-400 line-through decoration-accent/70 decoration-2 md:w-32">{t.from}</span>
                      <span className="text-accent" aria-hidden>→</span>
                      <span className="text-brand">{t.to}</span>
                    </div>
                  ))}
                </div>
                <ul className="mt-8 grid gap-4 border-t border-brand/15 pt-6 sm:grid-cols-3">
                  {[
                    { icon: "💬", title: "Share safely", body: "Talk without exposing your number." },
                    { icon: "🤝", title: "Daily partners", body: "Gym, chai, study, shopping." },
                    { icon: "✨", title: "Real, not fake", body: "Verified profiles, real meetups." },
                  ].map((item) => (
                    <li key={item.title}>
                      <span className="text-xl" aria-hidden>{item.icon}</span>
                      <p className="mt-1.5 font-semibold text-gray-900">{item.title}</p>
                      <p className="mt-0.5 text-sm text-gray-600">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 5. Inside the app — interactive showcase */}
        <section className="bg-white py-12 md:py-16" id="features">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Inside the app"
                title="Everything you need to meet people nearby"
                subtitle="Real tools from the Vybein app — from finding a plan to meeting safely."
              />
            </Reveal>
            <Reveal className="mt-10" delay={100}>
              <FeatureShowcase />
            </Reveal>
            <div className="mt-8 text-center">
              <Link
                href="/features"
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                Explore all features →
              </Link>
            </div>
          </div>
        </section>

        {/* 6. How it works — solid teal band */}
        <section className="relative overflow-hidden bg-brand py-12 text-white md:py-16" id="how-it-works">
          <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-brand-dark/60 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                dark
                eyebrow="How it works"
                title="From sign-up to your first meetup"
                subtitle="Four simple steps. No fake chats — only real connections."
              />
            </Reveal>
            <div className="relative mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              <span className="absolute left-[12%] right-[12%] top-7 hidden border-t-2 border-dashed border-white/25 lg:block" aria-hidden />
              {HOW_IT_WORKS_STEPS.map((step, i) => (
                <Reveal key={step.title} delay={i * 110} className="relative text-center lg:px-2">
                  <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-lg font-bold text-brand shadow-xl shadow-brand-dark/30">
                    0{i + 1}
                  </span>
                  <p className="mt-5 text-lg font-bold">{step.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{step.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Trust & safety — white with layered mockups */}
        <section className="bg-white py-12 md:py-16" id="trust">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <SectionHeading
                  align="left"
                  eyebrow="Trust & safety"
                  title="Safety, privacy, and open browsing first"
                  subtitle="Designed with female safety as the first priority. Understand what Vybein is before you install."
                />
                <dl className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                  {[
                    { icon: "🔓", tint: "bg-brand-light text-brand", title: "100% free browsing", body: "No browsing paywalls. Profiles and gallery photos are free to view." },
                    { icon: "🔒", tint: "bg-rose-50 text-accent", title: "Complete privacy", body: "Public profiles never show your mobile number or email." },
                    { icon: <VerifiedTick className="h-5 w-5" />, tint: "bg-blue-50", title: "Verified profiles", body: "Blue tick for ID verified members. Anti-dating community policy." },
                    { icon: "💸", tint: "bg-amber-50", title: "Transparent refunds", body: "If a paid activity is cancelled, the amount returns to your wallet." },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-lg ${item.tint}`} aria-hidden>
                        {item.icon}
                      </span>
                      <div>
                        <dt className="font-bold text-gray-900">{item.title}</dt>
                        <dd className="mt-1 text-sm leading-relaxed text-gray-600">{item.body}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <Reveal delay={120} className="relative mx-auto w-full max-w-md py-6">
                <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-brand-light via-white to-rose-50 blur-2xl" aria-hidden />
                <div className="relative w-[85%] -rotate-3">
                  <ProfileMock />
                </div>
                <div className="relative mt-3 ml-auto w-[88%] rotate-2">
                  <SafetyShareMock />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 9. Organizers — keep 100%, 0% ticket commission */}
        <section className="hero-dark relative overflow-hidden py-12 text-white md:py-16" id="organizers">
          <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand/50 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-amber-400/15 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
              <Reveal>
                <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-light ring-1 ring-brand-light/30">
                  For cafes, gyms, communities &amp; more
                </p>
                <h2 className="mt-5 font-heading text-balance text-3xl font-bold leading-[1.08] tracking-[-0.03em] md:text-[2.85rem]">
                  Host events.
                  <br />
                  Keep <span className="text-brand-light">100%</span> of your earnings.
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-white/75 md:text-lg">
                  List your events on Vybein, manage bookings and get paid. We charge 0% commission on your ticket sales.
                </p>
                <ul className="mt-8 space-y-3">
                  {[
                    "Create events with photos & policies",
                    "Get a verified organizer badge",
                    "Manage attendees & payments",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium text-white/90">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-light text-[10px] font-bold text-brand-dark">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <TrackedDownloadLink
                    ctaName="organizer_start_hosting"
                    surface="home_organizers"
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-amber-200 to-amber-400 px-6 py-3.5 text-sm font-bold text-amber-950 shadow-lg shadow-amber-900/25 transition hover:-translate-y-0.5 hover:brightness-105"
                  >
                    Start hosting on Google Play
                  </TrackedDownloadLink>
                  <Link href="/features#organizers" className="text-sm font-semibold text-white/75 transition hover:text-white">
                    Explore organizer tools →
                  </Link>
                </div>
                <p className="mt-3 text-sm text-white/55">iOS coming soon</p>
              </Reveal>
              <Reveal delay={120} className="relative mx-auto w-full max-w-[300px]">
                <div className="relative rotate-2">
                  <CreateEventMock step={3} />
                  <div className="absolute -right-3 bottom-16 z-20 rotate-3 rounded-2xl border-2 border-amber-300/80 bg-gradient-to-br from-brand-dark to-brand px-5 py-4 text-center shadow-2xl shadow-black/40 sm:-right-6">
                    <p className="font-heading text-4xl font-bold leading-none text-amber-300 sm:text-5xl">0%</p>
                    <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white/90">
                      Ticket
                      <br />
                      commission
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 10. Differentiation */}
        <section className="bg-brand-light/50 py-12 md:py-16" id="difference">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading eyebrow="Why Vybein" title="Not just events. Real connections." />
            </Reveal>
            <Reveal delay={100} className="mt-10 grid items-stretch gap-4 md:grid-cols-2">
              <div className="px-2 py-6 md:px-8 md:py-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Other apps</p>
                <ul className="mt-6 space-y-4 text-base text-gray-500 md:text-lg">
                  {["Only events, no real people to bond with", "Only chatting, no real-life meeting", "Endless scrolling that adds to loneliness"].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-200 text-xs font-bold text-gray-500">✕</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[2rem] bg-gradient-to-br from-brand to-brand-dark px-7 py-8 text-white shadow-[0_30px_60px_-20px_rgba(13,81,80,0.55)] md:px-10 md:py-10">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
                  <Image src="/logo.png" alt="" width={20} height={20} className="h-5 w-5 rounded" /> Vybein
                </p>
                <ul className="mt-6 space-y-4 text-base font-medium md:text-lg">
                  {["Real people nearby who share your vibe", "Real meetups for everyday routines", "Verification and family safety built in"].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-brand">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={160} className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <p className="rounded-2xl rounded-bl-sm bg-white px-5 py-3 text-base font-semibold text-gray-800 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.2)]">
                &ldquo;I finally found real friends!&rdquo; 🙌
              </p>
              <p className="rounded-2xl rounded-br-sm bg-brand px-5 py-3 text-base font-semibold text-white shadow-[0_10px_30px_-12px_rgba(20,114,112,0.5)]">
                &ldquo;No more boring weekends!&rdquo; 🎉
              </p>
            </Reveal>
          </div>
        </section>

        {/* 10. Final CTA */}
        <section className="hero-dark relative overflow-hidden py-12 text-white md:py-16" id="download-cta">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <Reveal>
                <h2 className="font-heading text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-6xl">
                  Stop feeling alone. <span className="text-gradient-vibe">Start living happily.</span>
                </h2>
                <p className="mt-5 max-w-md text-lg text-white/75">
                  Download Vybein and find your first activity partner today.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <PlayStoreButton variant="light" />
                  <span className="text-sm text-white/65">iOS coming soon</span>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <TrackedDownloadLink
                  className="relative block overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/15 transition hover:-translate-y-1"
                  ctaName="final_cta_promo_banner"
                  surface="home_download_cta"
                >
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={HOME_ACTIVITIES_NEAR_YOU}
                      alt="Vybein app showing activities near you"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 560px"
                    />
                  </div>
                </TrackedDownloadLink>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 11. FAQ */}
        <section className="bg-white py-12 md:py-16" id="faq">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="FAQ"
                title="Frequently asked questions"
                subtitle="Quick answers about Vybein, safety, privacy, and how we're different from chat or social apps."
              />
            </Reveal>
            <HomeFaqAccordion items={SITE_FAQ_ITEMS.slice(0, HOME_FAQ_COUNT)} />
            <p className="mt-8 text-center text-sm text-gray-500">
              <Link href="/faq" className="font-semibold text-brand transition hover:text-brand-dark">
                View all on the FAQ page →
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
