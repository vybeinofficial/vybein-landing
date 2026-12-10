import Image from "next/image";
import type { ReactNode } from "react";

/* Illustrative UI mockups styled after the Vybein Android app (teal header, activity cards,
   "Join Activity" buttons, bottom nav). Names, prices and places are sample data. */

const AVATAR_COLORS = ["#147270", "#FC3F5B", "#2F80ED", "#F59E0B", "#7C3AED", "#0EA5E9"];

export function VerifiedTick({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-label="Verified">
      <circle cx="12" cy="12" r="11" fill="#2F80ED" />
      <path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Avatar({ name, index = 0, className = "h-7 w-7 text-[10px]" }: { name: string; index?: number; className?: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white ring-2 ring-white ${className}`}
      style={{ backgroundColor: AVATAR_COLORS[index % AVATAR_COLORS.length] }}
    >
      {initials}
    </span>
  );
}

export function AvatarStack({ names, extra, size = "h-6 w-6 text-[9px]" }: { names: string[]; extra?: number; size?: string }) {
  return (
    <div className="flex items-center -space-x-2">
      {names.map((name, i) => (
        <Avatar key={name} name={name} index={i} className={size} />
      ))}
      {extra ? (
        <span className={`inline-flex items-center justify-center rounded-full bg-brand font-bold text-white ring-2 ring-white ${size}`}>
          +{extra}
        </span>
      ) : null}
    </div>
  );
}

export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative mx-auto w-[296px] rounded-[3.1rem] bg-gradient-to-b from-slate-700 via-gray-950 to-slate-900 p-[10px] shadow-[0_36px_80px_-18px_rgba(13,81,80,0.5),0_0_0_1px_rgba(255,255,255,0.12)_inset] ${className}`}
    >
      {/* Side hardware buttons */}
      <span className="absolute -left-[3px] top-28 h-10 w-[3px] rounded-l bg-slate-700" aria-hidden />
      <span className="absolute -left-[3px] top-42 h-10 w-[3px] rounded-l bg-slate-700" aria-hidden />
      <span className="absolute -right-[3px] top-32 h-14 w-[3px] rounded-r bg-slate-700" aria-hidden />
      <div className="absolute left-1/2 top-[18px] z-30 h-[20px] w-[86px] -translate-x-1/2 rounded-full bg-gray-950" aria-hidden />
      <div className="relative h-[596px] overflow-hidden rounded-[2.45rem] bg-slate-50 ring-1 ring-black/15">{children}</div>
    </div>
  );
}

function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div className={`flex items-center justify-between px-6 pt-3.5 text-[11px] font-semibold ${light ? "text-white" : "text-gray-900"}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1.5" aria-hidden>
        <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
          <path d="M2 18h3v4H2v-4zm5-4h3v8H7v-8zm5-4h3v12h-3V10zm5-4h3v16h-3V6z" />
        </svg>
        <span className={`h-2.5 w-5 rounded-[3px] border p-[1.5px] ${light ? "border-white/90" : "border-gray-900"}`}>
          <span className={`block h-full w-3/4 rounded-[1px] ${light ? "bg-white" : "bg-gray-900"}`} />
        </span>
      </span>
    </div>
  );
}

type ActivityCardProps = {
  image: string;
  title: string;
  subtitle: string;
  watching: number;
  spots: string;
  price: number;
  people: string[];
  extra: number;
};

export function ActivityCardMock({ image, title, subtitle, watching, spots, price, people, extra }: ActivityCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_8px_28px_-8px_rgba(15,23,42,0.14)] ring-1 ring-black/[0.06]">
      <div className="relative h-[96px]">
        <Image src={image} alt="" fill className="object-cover" sizes="260px" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" aria-hidden />
      </div>
      <div className="p-3.5">
        <div className="flex items-center justify-between text-[10px] font-medium text-gray-500">
          <span className="inline-flex items-center gap-1">
            <svg className="h-3 w-3 text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {watching} Watching
          </span>
          <span className="inline-flex items-center gap-1">
            <svg className="h-3 w-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" />
            </svg>
            {spots}
          </span>
        </div>
        <p className="mt-1.5 text-[13.5px] font-bold leading-tight text-gray-900">{title}</p>
        <p className="text-[10.5px] text-gray-500">{subtitle}</p>
        <div className="mt-2.5 flex items-center justify-between">
          <AvatarStack names={people} extra={extra} size="h-5 w-5 text-[8px]" />
          <span className="text-[10px] font-semibold text-brand">Open</span>
        </div>
        <div className="mt-2.5 rounded-lg bg-brand py-1.5 text-center text-[11px] font-semibold text-white shadow-sm">
          Join Activity · ₹{price}
        </div>
      </div>
    </div>
  );
}

function BottomNav() {
  return (
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-around border-t border-gray-100 bg-white/95 px-2 pb-4 pt-2 backdrop-blur">
      <div className="flex flex-col items-center gap-0.5 text-[9px] font-semibold text-brand">
        <svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
          <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
        </svg>
        Home
      </div>
      <div className="flex flex-col items-center gap-0.5 text-[9px] font-medium text-gray-400">
        <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        Explore
      </div>
      <div className="flex flex-col items-center gap-0.5 text-[9px] font-medium text-gray-400">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-sm font-bold leading-none text-white shadow-sm">+</span>
        Create
      </div>
      <div className="flex flex-col items-center gap-0.5 text-[9px] font-medium text-gray-400">
        <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
        </svg>
        Profile
      </div>
    </div>
  );
}

export function AppHomeScreen() {
  return (
    <div className="relative h-full">
      <div className="bg-gradient-to-b from-brand to-brand-dark pb-4">
        <StatusBar light />
        <div className="flex items-center justify-between px-4 pt-3">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="" width={24} height={24} className="h-6 w-6 rounded-md" />
            <span className="text-[15px] font-bold text-white">Vybein</span>
          </div>
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white" aria-hidden>
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
            </svg>
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
        </div>
        <p className="mt-2.5 flex items-center gap-1 px-4 text-[10px] font-medium text-white/80">
          <svg className="h-3 w-3 text-white/90" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
          </svg>
          Hazratganj, Lucknow
        </p>
        <div className="mx-4 mt-2 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[10.5px] text-gray-400 shadow-sm">
          <svg className="h-3.5 w-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          Search activities near you
        </div>
      </div>
      <div className="flex gap-1.5 overflow-hidden px-4 pt-3">
        {["☕ Food & Chai", "🏃 Sports", "✈️ Travel"].map((chip, i) => (
          <span
            key={chip}
            className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[9.5px] font-semibold ${i === 0 ? "bg-brand text-white" : "bg-white text-gray-600 ring-1 ring-gray-200"}`}
          >
            {chip}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between px-4 pt-3">
        <p className="text-[11.5px] font-bold text-gray-900">Trending Activities Near You</p>
        <p className="text-[9.5px] font-semibold text-brand">See all</p>
      </div>
      <div className="space-y-3 px-4 pt-2">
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
      <BottomNav />
    </div>
  );
}

export function FloatingToast({ icon, title, subtitle, className = "" }: { icon: ReactNode; title: string; subtitle: string; className?: string }) {
  return (
    <div className={`flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_20px_44px_-12px_rgba(15,23,42,0.22)] ring-1 ring-black/[0.06] backdrop-blur ${className}`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-light text-base">{icon}</span>
      <div className="leading-tight">
        <p className="text-[13px] font-bold text-gray-900">{title}</p>
        <p className="text-[11px] text-gray-500">{subtitle}</p>
      </div>
    </div>
  );
}

export function ChatMock() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_36px_-10px_rgba(15,23,42,0.14)] ring-1 ring-black/[0.06]">
      <div className="flex items-center gap-3 bg-gradient-to-r from-brand to-brand-dark px-4 py-3 text-white">
        <AvatarStack names={["Vikram P", "Sana A", "Neha S"]} size="h-7 w-7 text-[9px]" />
        <div className="leading-tight">
          <p className="text-sm font-bold">Morning gym crew</p>
          <p className="text-[11px] text-white/75">3 members · group chat</p>
        </div>
      </div>
      <div className="space-y-2.5 bg-slate-50/90 p-4 text-[13px]">
        <div>
          <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2 text-gray-800 shadow-sm">Anyone up for 6:30 tomorrow? 🏋️</p>
          <p className="mt-1 text-[10px] text-gray-400">6:12 PM</p>
        </div>
        <div className="flex flex-col items-end">
          <p className="w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-brand px-3.5 py-2 text-white shadow-sm">I&apos;m in! See you at the gate 💪</p>
          <p className="mt-1 text-[10px] text-gray-400">6:13 PM</p>
        </div>
        <div className="flex w-fit items-center gap-2 rounded-2xl rounded-tl-sm bg-white px-3.5 py-2 shadow-sm">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-[10px] text-white">▶</span>
          <span className="flex items-end gap-[3px]" aria-hidden>
            {[6, 12, 8, 14, 10, 16, 7, 12, 9, 5].map((h, i) => (
              <span key={i} className="w-[3px] rounded-full bg-brand/60" style={{ height: h }} />
            ))}
          </span>
          <span className="text-[11px] text-gray-500">0:08</span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-gray-100 bg-white px-3.5 py-2.5 text-xs text-gray-400">
        <span>Message Morning gym crew…</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white" aria-hidden>
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
          </svg>
        </span>
      </div>
    </div>
  );
}

export function WalletMock() {
  return (
    <div className="space-y-3">
      <div className="rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-5 text-white shadow-[0_14px_34px_-10px_rgba(20,114,112,0.45)]">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-white/75">Wallet balance</p>
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold">Vybein Pay</span>
        </div>
        <p className="mt-1 text-3xl font-bold tracking-tight">₹450</p>
        <div className="mt-4 flex gap-2">
          <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-brand-dark">+ Add money</span>
          <span className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold">Invoices</span>
        </div>
      </div>
      <div className="divide-y divide-gray-100 rounded-2xl bg-white shadow-[0_8px_24px_-8px_rgba(15,23,42,0.1)] ring-1 ring-black/[0.06]">
        {[
          { label: "Refund · Coffee Hangout", amount: "+₹18", positive: true },
          { label: "Join fee · Weekend Trek", amount: "−₹99", positive: false },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between px-4 py-3 text-[13px]">
            <span className="text-gray-700">{row.label}</span>
            <span className={`font-bold ${row.positive ? "text-emerald-600" : "text-gray-900"}`}>{row.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SafetyShareMock({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`rounded-2xl p-5 ${
        dark
          ? "bg-white/[0.08] shadow-2xl ring-1 ring-white/15 backdrop-blur"
          : "bg-white shadow-[0_12px_36px_-10px_rgba(15,23,42,0.14)] ring-1 ring-black/[0.06]"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </span>
          <div className="leading-tight">
            <p className={`text-sm font-bold ${dark ? "text-white" : "text-gray-900"}`}>Share meetup with family</p>
            <p className={`text-xs ${dark ? "text-white/65" : "text-gray-500"}`}>They see where and when you meet</p>
          </div>
        </div>
        <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${dark ? "bg-emerald-400/20 text-emerald-300" : "bg-emerald-50 text-emerald-700"}`}>
          Live
        </span>
      </div>
      <div className={`mt-4 rounded-xl p-3.5 text-[13px] ${dark ? "bg-white/10 text-white/90" : "bg-slate-50 text-gray-700"}`}>
        <p className="font-semibold">☕ Coffee Hangout</p>
        <p className={`mt-0.5 text-xs ${dark ? "text-white/60" : "text-gray-500"}`}>Today, 6:00 PM · Hazratganj, Lucknow</p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="flex-1 rounded-xl bg-brand py-2.5 text-center text-sm font-semibold text-white">Share safety link</span>
        <span className={`flex items-center gap-1 text-xs font-medium ${dark ? "text-emerald-300" : "text-emerald-600"}`}>✓ Mom opened</span>
      </div>
    </div>
  );
}

export function ProfileMock() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_12px_36px_-10px_rgba(15,23,42,0.14)] ring-1 ring-black/[0.06]">
      <div className="flex items-center gap-3">
        <Avatar name="Priya Sharma" index={1} className="h-12 w-12 text-sm" />
        <div className="leading-tight">
          <p className="flex items-center gap-1.5 text-[15px] font-bold text-gray-900">
            Priya S. <VerifiedTick />
          </p>
          <p className="text-xs text-gray-500">Lucknow · Sports &amp; Fitness</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {["🏃 Running", "☕ Chai", "📚 Study"].map((chip) => (
          <span key={chip} className="rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
            {chip}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs">
        <span className="text-gray-500">Mobile number</span>
        <span className="font-semibold text-gray-900">🔒 Hidden</span>
      </div>
    </div>
  );
}

export function CreateMeetupMock() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_12px_36px_-10px_rgba(15,23,42,0.14)] ring-1 ring-black/[0.06]">
      <p className="text-sm font-bold text-gray-900">Host an activity</p>
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Your vibe</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {["☕ Chai", "🏃 Fitness", "📚 Study", "✈️ Travel"].map((chip, i) => (
          <span
            key={chip}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${i === 0 ? "bg-brand text-white" : "bg-slate-100 text-gray-600"}`}
          >
            {chip}
          </span>
        ))}
      </div>
      <div className="mt-4 space-y-2.5 text-[13px]">
        {[
          { label: "Activity", value: "Evening chai & chat" },
          { label: "Location", value: "Hazratganj, Lucknow" },
          { label: "When", value: "Today, 6:00 PM" },
          { label: "Group size", value: "4 people" },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between rounded-xl border border-gray-200 px-3.5 py-2.5">
            <span className="text-gray-400">{row.label}</span>
            <span className="font-semibold text-gray-900">{row.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-brand py-2.5 text-center text-sm font-semibold text-white">Create activity</div>
    </div>
  );
}

export function EventCardMock() {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] ring-1 ring-black/[0.06]">
      <div className="relative h-44">
        <Image
          src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=70&w=640"
          alt=""
          fill
          className="object-cover"
          sizes="360px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" aria-hidden />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow">
          Event
        </span>
      </div>
      <div className="p-5">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
          Lucknow Yoga Club <VerifiedTick className="h-3.5 w-3.5" />
        </p>
        <p className="mt-1 text-lg font-bold text-gray-900">Sunday Sunrise Yoga</p>
        <p className="text-sm text-gray-500">Gomti Riverfront · Sun, 6:00 AM</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AvatarStack names={["Aisha K", "Rohan M", "Neha S"]} extra={21} />
            <span className="text-xs text-gray-500">booked</span>
          </div>
          <p className="text-lg font-bold text-gray-900">₹299</p>
        </div>
        <div className="mt-4 rounded-xl bg-accent py-2.5 text-center text-sm font-semibold text-white shadow-md shadow-accent/25">Book now</div>
      </div>
    </div>
  );
}

/** Organizer home: verified brand, events, bookings, 0% commission. */
export function OrganizerHomeMock({
  className = "",
  framed = true,
}: {
  className?: string;
  framed?: boolean;
}) {
  const screen = (
    <div className="relative h-full bg-slate-50">
      <div className="bg-gradient-to-b from-brand to-brand-dark pb-5">
        <StatusBar light />
        <div className="flex items-center justify-between px-4 pt-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-lg" aria-hidden>
              ☕
            </span>
            <div className="leading-tight">
              <p className="flex items-center gap-1 text-[13px] font-bold text-white">
                Cafe Bloom <VerifiedTick className="h-3.5 w-3.5" />
              </p>
              <p className="text-[10px] text-white/70">Organizer · Hazratganj</p>
            </div>
          </div>
          <span className="rounded-full bg-amber-300/20 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-amber-200 ring-1 ring-amber-300/40">
            0% fee
          </span>
        </div>
        <div className="mx-4 mt-4 grid grid-cols-3 gap-2">
          {[
            { label: "Events", value: "4" },
            { label: "Bookings", value: "86" },
            { label: "Reviews", value: "4.8" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-white/10 px-2 py-2.5 text-center ring-1 ring-white/10">
              <p className="text-[15px] font-bold text-white">{stat.value}</p>
              <p className="text-[9px] font-medium text-white/65">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 px-4 pt-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-bold text-gray-900">Your events</p>
          <p className="text-[10px] font-semibold text-brand">See all</p>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/[0.06]">
          <div className="relative h-[72px]">
            <Image
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=70&w=480"
              alt=""
              fill
              className="object-cover"
              sizes="260px"
            />
            <span className="absolute left-2.5 top-2.5 rounded-full bg-accent px-2 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white">
              Live
            </span>
          </div>
          <div className="p-3">
            <p className="text-[12px] font-bold text-gray-900">Sunday Sunrise Yoga</p>
            <p className="text-[10px] text-gray-500">Sun, 6:00 AM · 24 booked</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[10px] font-semibold text-brand">Manage attendees</span>
              <span className="text-[12px] font-bold text-gray-900">₹299</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/[0.06]">
          <p className="text-[12px] font-bold text-gray-900">Chai &amp; Networking Night</p>
          <p className="text-[10px] text-gray-500">Fri, 7:00 PM · 12 booked</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-2/3 rounded-full bg-brand" />
          </div>
          <p className="mt-1 text-[9px] text-gray-400">20 of 30 slots filled</p>
        </div>

        <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-white px-3.5 py-3">
          <p className="text-[11px] font-bold text-amber-900">Keep 100% of ticket earnings</p>
          <p className="mt-0.5 text-[10px] leading-relaxed text-amber-800/80">
            Vybein charges 0% commission on your ticket sales.
          </p>
        </div>

        <div className="rounded-xl bg-brand py-2.5 text-center text-[12px] font-semibold text-white">
          + Create new event
        </div>
      </div>
    </div>
  );
  if (!framed) return screen;
  return <PhoneFrame className={className}>{screen}</PhoneFrame>;
}

/** In-app chooser: Personal vibe vs Business / organizer — same app, two paths. */
export function AccountChoiceMock({
  className = "",
  framed = true,
}: {
  className?: string;
  framed?: boolean;
}) {
  const screen = (
    <div className="relative h-full bg-slate-50">
      <div className="bg-gradient-to-b from-brand to-brand-dark pb-6">
        <StatusBar light />
        <div className="px-5 pt-5">
          <p className="text-[17px] font-bold leading-snug text-white">
            How will you use <span className="text-brand-light">Vybein</span>?
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-white/75">
            Pick the one that fits you. Once you save, your choice stays.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5 px-4 pt-4">
        <div className="flex min-h-[200px] flex-col rounded-2xl border border-emerald-200/80 bg-gradient-to-b from-emerald-50 to-white p-3.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-base shadow-sm ring-1 ring-emerald-100" aria-hidden>
            👤
          </span>
          <p className="mt-3 text-[12px] font-bold text-gray-900">For Personal Vibe</p>
          <p className="mt-1.5 flex-1 text-[10px] leading-relaxed text-gray-500">
            Find activity buddies near you, meet others, and book a slot at an event.
          </p>
          <p className="mt-3 text-right text-sm font-bold text-brand" aria-hidden>
            →
          </p>
        </div>
        <div className="flex min-h-[200px] flex-col rounded-2xl border border-amber-200/80 bg-gradient-to-b from-amber-50 to-white p-3.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-base shadow-sm ring-1 ring-amber-100" aria-hidden>
            🏪
          </span>
          <p className="mt-3 text-[12px] font-bold text-gray-900">For Business</p>
          <p className="mt-1.5 flex-1 text-[10px] leading-relaxed text-gray-500">
            Create events for your cafe, shop, or community. We verify your brand before you host.
          </p>
          <p className="mt-3 text-right text-sm font-bold text-amber-700" aria-hidden>
            →
          </p>
        </div>
      </div>
      <p className="absolute inset-x-0 bottom-8 px-6 text-center text-[10px] text-gray-400">
        Same app · Same download · Two ways to use it
      </p>
    </div>
  );
  if (!framed) return screen;
  return <PhoneFrame className={className}>{screen}</PhoneFrame>;
}

/** Organizer create-event flow, shown as a phone screen. */
export function CreateEventMock({
  className = "",
  step = 3,
  framed = true,
}: {
  className?: string;
  step?: 1 | 3;
  framed?: boolean;
}) {
  const progress = step === 1 ? 25 : 75;
  const screen = (
    <div className="relative h-full bg-white">
      <StatusBar />
      <div className="px-5 pt-4">
        <p className="text-[15px] font-bold text-gray-900">Create your event</p>
        <p className="text-[11px] text-gray-500">
          {step === 1 ? "Let's set up your event!" : "Just a few more details…"}
        </p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand to-brand-dark"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] font-medium text-gray-400">
          <span>Step {step} of 4</span>
          <span>{progress}% complete</span>
        </div>
      </div>

      {step === 1 ? (
        <div className="space-y-3 px-5 pt-5">
          <div>
            <p className="text-[13px] font-bold text-gray-900">Event title</p>
            <p className="text-[10px] text-gray-500">What are you hosting?</p>
            <div className="mt-2 rounded-xl border border-gray-200 bg-slate-50 px-3.5 py-2.5 text-[12px] text-gray-400">
              Event title
            </div>
          </div>
          <div>
            <p className="text-[12px] font-semibold text-gray-800">Event photos</p>
            <div className="mt-2 flex h-28 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-slate-50 px-4 text-center text-[10px] leading-relaxed text-gray-400">
              Tap to upload
              <br />
              Up to 5 photos
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 px-5 pt-5">
          <div>
            <p className="text-[13px] font-bold text-gray-900">Who can join</p>
            <p className="text-[10px] text-gray-500">Slots, age and ticket</p>
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-semibold text-gray-700">Total slots</p>
            <div className="rounded-xl border border-gray-200 bg-slate-50 px-3.5 py-2.5 text-[12px] text-gray-500">
              40
            </div>
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-semibold text-gray-700">Age preference</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-gray-200 bg-slate-50 px-3.5 py-2.5 text-[12px] text-gray-500">18</div>
              <div className="rounded-xl border border-gray-200 bg-slate-50 px-3.5 py-2.5 text-[12px] text-gray-500">To</div>
            </div>
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-semibold text-gray-700">Ticket price</p>
            <div className="rounded-xl border border-gray-200 bg-slate-50 px-3.5 py-2.5 text-[12px] font-semibold text-gray-900">
              ₹ 99
            </div>
          </div>
          <div className="rounded-xl bg-brand py-2.5 text-center text-sm font-semibold text-white">Continue</div>
        </div>
      )}
    </div>
  );
  if (!framed) return screen;
  return <PhoneFrame className={className}>{screen}</PhoneFrame>;
}
