/**
 * Single source of truth for what the Vybein app does.
 * Every item maps to a real screen in vybein-app/lib/view or a backend service
 * in vybein-backend/src/services. Keep claims in sync with the app.
 */

export type FeatureIcon = "pin" | "calendar" | "check" | "chat" | "shield" | "wallet" | "star" | "gift" | "users";

export type AppFeature = {
  title: string;
  body: string;
  icon: FeatureIcon;
};

export const ORGANIZER_FEATURES: AppFeature[] = [
  {
    title: "Organizer account",
    body: "In the same app, switch to an organizer account and apply with your business details.",
    icon: "users",
  },
  {
    title: "Get verified",
    body: "Submit verification details so attendees can trust your events and see your verified organizer badge.",
    icon: "shield",
  },
  {
    title: "Create events",
    body: "Publish events with photos, description, what's included, cancellation policy, and age or gender preferences.",
    icon: "calendar",
  },
  {
    title: "0% ticket commission",
    body: "Keep 100% of your ticket earnings. Vybein charges 0% commission on ticket sales.",
    icon: "wallet",
  },
  {
    title: "Manage attendees",
    body: "See who has booked, check payment status, and manage your attendee list from one place.",
    icon: "check",
  },
  {
    title: "Organizer profile and reviews",
    body: "Your organizer profile shows your story, address, and reviews from attendees.",
    icon: "star",
  },
];

export type SpotlightMock = "activities" | "create" | "chat" | "safety" | "wallet";

export type FeatureSpotlight = {
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  mock: SpotlightMock;
};

export const FEATURE_SPOTLIGHTS: FeatureSpotlight[] = [
  {
    eyebrow: "Discover",
    title: "See what's happening near you",
    body: "The home screen shows trending activities around you, so you always know who is planning what.",
    bullets: ["Filter by city and category", "See spots left and who is joining", "Send a join request in one tap"],
    mock: "activities",
  },
  {
    eyebrow: "Host",
    title: "Create your own meetup",
    body: "Can't find the plan you want? Host it. Pick your vibe and people nearby can ask to join.",
    bullets: ["Choose your vibe and activity", "Set the exact place on the map", "Pick timing and group size"],
    mock: "create",
  },
  {
    eyebrow: "Talk",
    title: "Trusted chat before you meet",
    body: "Plan everything inside the app. You never need to share your phone number.",
    bullets: ["One-on-one and group chats", "Voice messages and typing indicator", "Your number stays hidden"],
    mock: "chat",
  },
  {
    eyebrow: "Stay safe",
    title: "Know who you meet, and let family know too",
    body: "Verification and safety sharing are built into every meetup.",
    bullets: ["Blue verified tick after ID verification", "Share a safety link with family", "Give feedback after every meetup"],
    mock: "safety",
  },
  {
    eyebrow: "Pay",
    title: "Wallet with automatic refunds",
    body: "Small join fees are paid from your Vybein wallet, and every rupee is tracked.",
    bullets: ["Add money and pay join fees", "Refund to wallet if a paid request is cancelled", "Invoices for paid activities"],
    mock: "wallet",
  },
];

export const MORE_FEATURES: AppFeature[] = [
  {
    title: "Join requests",
    body: "Hosts approve who joins their meetup, so every group stays comfortable.",
    icon: "check",
  },
  {
    title: "Meetup feedback",
    body: "Share feedback after a meetup ends to keep the community genuine.",
    icon: "star",
  },
  {
    title: "Refer friends",
    body: "Invite friends with your referral code and grow your local circle.",
    icon: "gift",
  },
  {
    title: "Notifications",
    body: "Get alerts for join requests, new messages, and meetup updates.",
    icon: "calendar",
  },
  {
    title: "Help and support",
    body: "Raise a support ticket from the app and track replies.",
    icon: "chat",
  },
  {
    title: "Organizer events",
    body: "Discover events from verified organizers near you and book a spot.",
    icon: "users",
  },
];

export const ORGANIZER_STEPS = [
  { title: "Choose an organizer account", body: "In the same Vybein app, select For Business and start your organizer application." },
  { title: "Submit details and get verified", body: "Add your business details and verification documents." },
  { title: "Publish your first event", body: "Add photos, timing, price and policies — keep 100% of ticket earnings." },
];

export const HOW_IT_WORKS_STEPS = [
  {
    title: "Sign up with your mobile number",
    body: "Verify with a one-time password. Your number is never shown on your public profile.",
  },
  {
    title: "Build your profile and pick your vibe",
    body: "Add your photos, interests, and what kind of activities you enjoy.",
  },
  {
    title: "Find or create a meetup",
    body: "Browse meetups nearby or create your own, then send a join request.",
  },
  {
    title: "Chat, then meet in real life",
    body: "Talk in the in-app chat, share your meetup with family, and go meet.",
  },
];
