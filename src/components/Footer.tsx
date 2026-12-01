import Image from "next/image";
import Link from "next/link";
import { SOCIAL_FACEBOOK, SOCIAL_INSTAGRAM, SOCIAL_X, SOCIAL_YOUTUBE } from "@/lib/site";

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-300 pt-16 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <Image className="h-10 w-10 rounded-xl" src="/logo.png" alt="Vybein Logo" width={40} height={40} />
                            <span className="font-heading font-bold text-2xl text-white tracking-tight">Vybein</span>
                        </div>
                        <p className="text-sm text-slate-400 mb-5 max-w-sm leading-relaxed">
                            Find nearby activity partners for gym, tea, study, and everyday plans. Private in-app chat, free browsing, and safety tools designed with women first.
                        </p>
                        <div className="flex items-center gap-3">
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
                                    className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-brand hover:bg-brand hover:text-white"
                                >
                                    {social.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-white mb-4">Company</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
                            <li><Link href="/careers" className="hover:text-white transition">Careers</Link></li>
                            <li><Link href="/features" className="hover:text-white transition">Features</Link></li>
                            <li><Link href="/faq" className="hover:text-white transition">FAQ</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-white mb-4">Legal</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-white transition">Terms of Service</Link></li>
                            <li><Link href="/cookies" className="hover:text-white transition">Cookie Policy</Link></li>
                            <li><Link href="/account-deletion" className="hover:text-white transition">Account Deletion</Link></li>
                            <li><Link href="/disclaimer" className="hover:text-white transition">Disclaimer</Link></li>
                            <li><Link href="/child-safety" className="hover:text-white transition">Child Safety</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-white mb-4">Contact</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><a href="mailto:support@vybein.com" className="hover:text-white transition">support@vybein.com</a></li>
                            <li className="leading-relaxed">62, Dayal Fort, Aliganj, Lucknow, Uttar Pradesh, 226022</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>© 2026 Vybein Inc. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Made for real-life community connections</p>
                </div>
            </div>
        </footer>
    );
}
