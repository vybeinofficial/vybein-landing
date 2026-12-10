"use client";

import { useState, type ReactNode } from "react";
import {
  AccountChoiceMock,
  AppHomeScreen,
  ChatMock,
  CreateEventMock,
  OrganizerHomeMock,
  PhoneFrame,
  WalletMock,
} from "@/components/ui/AppMockups";

const TABS = [
  { id: "worlds", label: "Worlds" },
  { id: "home", label: "Home" },
  { id: "chat", label: "Chat" },
  { id: "organizer", label: "Organizer" },
  { id: "host", label: "Host" },
  { id: "wallet", label: "Wallet" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function ScreenShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-slate-50">
      <div className="bg-gradient-to-b from-brand to-brand-dark px-5 pb-4 pt-12 text-white">
        <p className="text-base font-bold">{title}</p>
      </div>
      <div className="flex-1 overflow-hidden p-4">{children}</div>
    </div>
  );
}

/* Interactive phone: Worlds + personal screens + organizer screens, chips underneath. */
export default function HeroAppTabs() {
  const [active, setActive] = useState<TabId>("worlds");

  return (
    <div className="flex flex-col items-center">
      <PhoneFrame>
        <div key={active} className="animate-fade-up h-full">
          {active === "worlds" ? <AccountChoiceMock framed={false} /> : null}
          {active === "home" ? <AppHomeScreen /> : null}
          {active === "chat" ? (
            <ScreenShell title="Messages">
              <ChatMock />
            </ScreenShell>
          ) : null}
          {active === "organizer" ? <OrganizerHomeMock framed={false} /> : null}
          {active === "host" ? <CreateEventMock framed={false} step={3} /> : null}
          {active === "wallet" ? (
            <ScreenShell title="Wallet">
              <WalletMock />
              <p className="mt-3 rounded-2xl bg-brand-light px-4 py-3 text-[12px] leading-snug text-brand-dark">
                If a paid join request is cancelled, the amount returns to your wallet automatically.
              </p>
            </ScreenShell>
          ) : null}
        </div>
      </PhoneFrame>

      <div
        role="tablist"
        aria-label="App screens"
        className="mt-8 flex max-w-full flex-wrap justify-center gap-1 rounded-full bg-white/[0.07] p-1.5 ring-1 ring-white/15 backdrop-blur sm:gap-1.5"
      >
        {TABS.map((tab) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(tab.id)}
              className={`rounded-full px-2.5 py-2 text-[11px] font-semibold transition sm:px-3.5 sm:text-sm ${
                selected ? "bg-white text-brand-dark shadow-sm" : "text-white/70 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
