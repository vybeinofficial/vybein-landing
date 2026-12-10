import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FeatureIconSvg } from "@/components/features/FeatureCard";
import PlayStoreButton from "@/components/home/PlayStoreButton";
import {
  ActivityCardMock,
  AppHomeScreen,
  ChatMock,
  CreateEventMock,
  CreateMeetupMock,
  PhoneFrame,
  ProfileMock,
  SafetyShareMock,
  WalletMock,
} from "@/components/ui/AppMockups";
import {
  FEATURE_SPOTLIGHTS,
  HOW_IT_WORKS_STEPS,
  MORE_FEATURES,
  ORGANIZER_FEATURES,
  ORGANIZER_STEPS,
  type SpotlightMock,
} from "@/lib/app-features";
import { SITE_URL } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";

const ICON_TINTS = [
  "bg-brand-light text-brand",
  "bg-rose-50 text-accent",
  "bg-blue-50 text-verified",
  "bg-amber-50 text-amber-600",
  "bg-violet-50 text-violet-600",
  "bg-emerald-50 text-emerald-600",
];

export const metadata: Metadata = {
  title: "Features",
  description:
    "See what you can do on Vybein: find nearby meetups, create your own, chat in-app, share meetups with family, and host events as an organizer.",
  alternates: {
    canonical: `${SITE_URL}/features`,
  },
};

function SpotlightVisual({ mock }: { mock: SpotlightMock }) {
  switch (mock) {
    case "activities":
      return (
        <div className="grid w-full max-w-md gap-4 sm:grid-cols-2">
          <ActivityCardMock
            image="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=70&w=480"
            title="Coffee Hangout"
            subtitle="Cafe & Good Vibes"
            watching={18}
            spots="3/6"
            price={18}
            people={["Aisha K", "Rohan M", "Neha S"]}
            extra={3}
          />
          <ActivityCardMock
            image="/home/gym-together.jpg"
            title="Gym Workout"
            subtitle="Fitness & Healthy Lifestyle"
            watching={25}
            spots="2/8"
            price={5}
            people={["Vikram P", "Sana A"]}
            extra={5}
          />
        </div>
      );
    case "create":
      return (
        <div className="w-full max-w-sm">
          <CreateMeetupMock />
        </div>
      );
    case "chat":
      return (
        <div className="w-full max-w-sm">
          <ChatMock />
        </div>
      );
    case "safety":
      return (
        <div className="w-full max-w-sm space-y-4">
          <ProfileMock />
          <SafetyShareMock />
        </div>
      );
    case "wallet":
      return (
        <div className="w-full max-w-sm">
          <WalletMock />
        </div>
      );
  }
}

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main className="overflow-x-hidden">
        {/* 1. Hero — immersive dark teal */}
        <section className="hero-dark relative overflow-hidden pt-28 pb-14 text-white md:pt-36 md:pb-20">
          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/85 ring-1 ring-white/15">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
              Platform features
            </p>
            <h1 className="mt-6 font-heading text-balance text-4xl font-bold leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              Everything you can do on <span className="text-[#7ee3d6]">Vybein</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/75 sm:text-xl">
              Find people nearby who share your vibe, plan real activities together, and talk safely inside the app.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <PlayStoreButton variant="light" />
              <a href="#how-it-works" className="font-semibold text-white/85 transition hover:text-white">
                See how it works →
              </a>
            </div>
            <nav className="mt-10 flex flex-wrap justify-center gap-2.5" aria-label="Page sections">
              {[
                { href: "#members", label: "For members" },
                { href: "#more", label: "More tools" },
                { href: "#how-it-works", label: "How it works" },
                { href: "#organizers", label: "For organizers" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white/80 ring-1 ring-white/10 transition hover:bg-white/15 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="relative mx-auto mt-14 max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="absolute inset-x-1/4 top-10 bottom-10 rounded-full bg-brand/50 blur-3xl" aria-hidden />
            <div className="relative flex items-center justify-center gap-8">
              <div className="animate-float hidden w-72 -rotate-3 lg:block">
                <ChatMock />
              </div>
              <PhoneFrame>
                <AppHomeScreen />
              </PhoneFrame>
              <div className="animate-float-slow hidden w-72 rotate-3 lg:block">
                <WalletMock />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Spotlights — alternating full-bleed bands, NO wrapper cards around mockups */}
        <div id="members" className="scroll-mt-20">
          {FEATURE_SPOTLIGHTS.map((spot, i) => (
            <section
              key={spot.title}
              className={`py-12 md:py-16 ${i % 2 === 0 ? "bg-white" : "bg-brand-light/45"}`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                  <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand">
                      <span className="font-heading text-4xl font-bold tracking-tight text-brand/25">0{i + 1}</span>
                      {spot.eyebrow}
                    </p>
                    <h2 className="mt-3 font-heading text-balance text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-slate-950 md:text-[2.75rem]">
                      {spot.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">{spot.body}</p>
                    <ul className="mt-7 flex flex-wrap gap-2.5">
                      {spot.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="inline-flex items-center gap-2 rounded-full bg-brand-light/70 px-4 py-2 text-sm font-semibold text-brand-dark ring-1 ring-brand/10"
                        >
                          <span className="font-bold text-brand">✓</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                  <Reveal delay={120} className={`relative flex justify-center py-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="pointer-events-none absolute inset-0 m-auto h-[80%] w-[80%] rounded-full bg-gradient-to-br from-brand/20 via-brand-light to-accent/10 blur-3xl" aria-hidden />
                    <div className="relative flex w-full justify-center">
                      <SpotlightVisual mock={spot.mock} />
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* 3. More features — open hairline grid, zero cards */}
        <section id="more" className="scroll-mt-20 bg-white py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">And more</p>
              <h2 className="mt-3 font-heading text-balance text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-slate-950 md:text-[2.75rem]">
                Small things that make a big difference
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {MORE_FEATURES.map((feature, i) => (
                <Reveal key={feature.title} delay={(i % 3) * 90} className="flex gap-4">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${ICON_TINTS[i % ICON_TINTS.length]}`}>
                    <FeatureIconSvg icon={feature.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{feature.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. How it works — solid teal band */}
        <section id="how-it-works" className="relative scroll-mt-20 overflow-hidden bg-brand py-12 text-white md:py-16">
          <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">How it works</p>
              <h2 className="mt-3 font-heading text-balance text-3xl font-bold leading-[1.1] tracking-[-0.02em] md:text-[2.75rem]">
                From sign-up to your first meetup
              </h2>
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

        {/* 5. Organizers — keep 100%, 0% ticket commission */}
        <section id="organizers" className="hero-dark relative scroll-mt-20 overflow-hidden py-12 text-white md:py-16">
          <div className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-brand/40 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-amber-400/15 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <Reveal className="relative mx-auto w-full max-w-[280px] -rotate-2">
                <CreateEventMock step={3} />
                <div className="absolute -right-4 bottom-14 z-20 rotate-3 rounded-2xl border-2 border-amber-300/80 bg-gradient-to-br from-brand-dark to-brand px-4 py-3.5 text-center shadow-2xl shadow-black/40">
                  <p className="font-heading text-4xl font-bold leading-none text-amber-300">0%</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/90">
                    Ticket
                    <br />
                    commission
                  </p>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-light ring-1 ring-brand-light/30">
                  For cafes, gyms, communities &amp; more
                </p>
                <h2 className="mt-4 font-heading text-balance text-3xl font-bold leading-[1.08] tracking-[-0.03em] md:text-[2.75rem]">
                  Host events. Keep <span className="text-brand-light">100%</span> of your earnings.
                </h2>
                <p className="mt-4 max-w-xl text-base text-white/75 md:text-lg">
                  List your events on Vybein, manage bookings and get paid. We charge 0% commission on your ticket sales — in the same app users already use.
                </p>
                <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                  {ORGANIZER_FEATURES.map((feature) => (
                    <div key={feature.title} className="flex gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light/15 text-brand-light">
                        <FeatureIconSvg icon={feature.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-bold text-white">{feature.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-white/65">{feature.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="mt-12 border-t border-white/15 pt-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">Become an organizer in 3 steps</p>
              <ol className="mt-8 grid gap-8 md:grid-cols-3">
                {ORGANIZER_STEPS.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-gray-900">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-white">{step.title}</p>
                      <p className="mt-1 text-sm text-white/70">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 6. CTA band */}
        <section className="hero-dark relative overflow-hidden py-12 text-white md:py-16">
          <Reveal className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-heading text-balance text-4xl font-bold tracking-[-0.03em] md:text-6xl">
              Ready to find <span className="text-gradient-vibe">your vibe?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-white/80">
              Download Vybein on Android. iOS version is coming soon.
            </p>
            <div className="mt-8 flex justify-center">
              <PlayStoreButton variant="light" />
            </div>
            <p className="mx-auto mt-10 max-w-2xl border-t border-white/15 pt-6 text-xs leading-relaxed text-white/70">
              Vybein is a digital platform. Meetups and events are created by users and organizers in the app. Use your own judgement and read our{" "}
              <Link href="/faq" className="font-semibold text-white underline">FAQ</Link> and{" "}
              <Link href="/terms" className="font-semibold text-white underline">Terms</Link> before you meet someone.
            </p>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
