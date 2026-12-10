"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  ActivityCardMock,
  ChatMock,
  FloatingToast,
  ProfileMock,
  SafetyShareMock,
  VerifiedTick,
  WalletMock,
} from "@/components/ui/AppMockups";

const DURATION_MS = 6500;

const ITEMS = [
  {
    eyebrow: "Discover",
    title: "Nearby meetups",
    body: "Browse trending activities around your location, see how many spots are left, and send a join request in one tap.",
    bullets: ["Filter by city and category", "Live spots count and host approval", "Or host your own meetup on the map"],
  },
  {
    eyebrow: "Chat & verify",
    title: "Trusted chat & verified profiles",
    body: "Plan everything in one-on-one or group chats with voice messages. ID-verified members carry a blue tick, and your mobile number stays hidden.",
    bullets: ["No phone number or email on public profiles", "Voice notes and group chat for every meetup", "Blue verified tick after ID check"],
  },
  {
    eyebrow: "Stay safe",
    title: "Share your meetup with family",
    body: "Send a live safety link to family or close friends so they know where and when you are meeting.",
    bullets: ["Share meetup place and time", "Feedback after every meetup", "Anti-dating community policy"],
  },
  {
    eyebrow: "Pay",
    title: "Wallet with automatic refunds",
    body: "Small join fees are paid from your Vybein wallet. If a paid request is cancelled, the amount returns automatically.",
    bullets: ["Add money and pay join fees", "Automatic refund to wallet", "Invoices for paid activities"],
  },
] as const;

const STUDY_CARD = {
  image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=70&w=480",
  title: "Study Session",
  subtitle: "Library & Study Group",
  watching: 48,
  spots: "3/6",
  price: 12,
  people: ["Aisha K", "Rohan M", "Neha S"],
  extra: 5,
};

/* `compact` is the inline mobile version: fewer layers, no floating toasts. */
function Visual({ index, compact = false }: { index: number; compact?: boolean }) {
  switch (index) {
    case 0:
      if (compact) {
        return (
          <div className="w-full max-w-[260px]">
            <ActivityCardMock {...STUDY_CARD} />
          </div>
        );
      }
      return (
        <div className="grid w-full max-w-lg grid-cols-2 gap-4">
          <ActivityCardMock {...STUDY_CARD} />
          <div className="mt-10">
            <ActivityCardMock
              image="https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&q=70&w=480"
              title="Weekend Trek"
              subtitle="Travel & Trails"
              watching={31}
              spots="5/10"
              price={99}
              people={["Vikram P", "Sana A"]}
              extra={3}
            />
          </div>
        </div>
      );
    case 1:
      if (compact) {
        return (
          <div className="w-full max-w-sm">
            <ChatMock />
          </div>
        );
      }
      return (
        <div className="relative w-full max-w-md">
          <ChatMock />
          <div className="relative -mt-10 ml-auto w-[78%] -mr-8">
            <ProfileMock />
          </div>
        </div>
      );
    case 2:
      return (
        <div className="relative w-full max-w-sm">
          <SafetyShareMock />
          {compact ? null : (
            <FloatingToast
              className="animate-float absolute -bottom-10 -left-12"
              icon={<VerifiedTick className="h-5 w-5" />}
              title="Host is ID verified"
              subtitle="Know who you meet"
            />
          )}
        </div>
      );
    default:
      return (
        <div className="relative w-full max-w-sm">
          <WalletMock />
          {compact ? null : (
            <FloatingToast
              className="animate-float absolute -right-12 -top-10"
              icon="💸"
              title="Refund received"
              subtitle="+₹18 back to wallet"
            />
          )}
        </div>
      );
  }
}

export default function FeatureShowcase() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!autoplay || hovering) return;
    /* Autoplay only on desktop: on mobile the accordion height changes would shift the page while reading. */
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % ITEMS.length), DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [active, autoplay, hovering]);

  return (
    <div
      className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div role="tablist" aria-label="App features" className="space-y-2">
        {ITEMS.map((item, i) => {
          const selected = i === active;
          return (
            <div
              key={item.title}
              className={`relative overflow-hidden rounded-2xl transition ${selected ? "bg-brand-light/70" : "hover:bg-gray-50"}`}
            >
              <button
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActive(i);
                  setAutoplay(false);
                }}
                className="group flex w-full items-center gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
                    selected ? "bg-brand text-white" : "bg-gray-100 text-gray-500 group-hover:text-brand"
                  }`}
                >
                  0{i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-xs font-bold uppercase tracking-[0.18em] ${selected ? "text-brand" : "text-gray-400"}`}>
                    {item.eyebrow}
                  </span>
                  <span className={`mt-0.5 block text-lg font-bold md:text-xl ${selected ? "text-gray-900" : "text-gray-700"}`}>
                    {item.title}
                  </span>
                </span>
                <span
                  className={`text-xl text-gray-400 transition lg:hidden ${selected ? "rotate-45 text-brand" : ""}`}
                  aria-hidden
                >
                  +
                </span>
              </button>

              {selected ? (
                <div className="animate-fade-up px-4 pb-6 sm:px-6">
                  <div className="sm:pl-14">
                    <p className="text-base leading-relaxed text-gray-600">{item.body}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.bullets.map((bullet) => (
                        <span key={bullet} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-dark ring-1 ring-brand/15">
                          ✓ {bullet}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 flex justify-center lg:hidden">
                    <Visual index={i} compact />
                  </div>
                </div>
              ) : null}

              {selected && autoplay ? (
                <span className="absolute inset-x-0 bottom-0 hidden h-[3px] bg-brand/10 lg:block" aria-hidden>
                  <span
                    key={`${active}-${hovering}`}
                    className="animate-progress block h-full bg-brand"
                    style={{ "--progress-duration": `${DURATION_MS}ms`, animationPlayState: hovering ? "paused" : "running" } as CSSProperties}
                  />
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="relative hidden min-h-[420px] items-center justify-center py-8 lg:flex">
        <div className="pointer-events-none absolute inset-0 m-auto h-[85%] w-[85%] rounded-full bg-gradient-to-br from-brand/20 via-brand-light to-accent/10 blur-3xl" aria-hidden />
        <div key={active} className="animate-fade-up relative flex w-full justify-center">
          <Visual index={active} />
        </div>
      </div>
    </div>
  );
}
