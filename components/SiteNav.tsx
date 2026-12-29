"use client";

import { IconMenu2, IconX } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { MobileNav, MobileNavHeader, MobileNavMenu, NavBody, Navbar, NavItems } from "@/components/ui/resizable-navbar";

const LINKS = [
    { name: "Explore", link: "/explore" },
    { name: "Tracker", link: "/tracker" },
];

export function SiteNav({ account }: { account: ReactNode }) {
    return <Nav pathname={usePathname()} account={account} />;
}

export function SiteNavFallback({ account }: { account: ReactNode }) {
    return <Nav pathname="" account={account} />;
}

function Logo() {
    return (
        <Link href="/" className="relative z-20 px-2 py-1 text-lg font-semibold tracking-tight">
            My<span className="text-emerald-400">PR</span>
        </Link>
    );
}

function Nav({ pathname, account }: { pathname: string; account: ReactNode }) {
    const [open, setOpen] = useState(false);
    const items = LINKS.map((l) => ({ ...l, active: pathname.startsWith(l.link) }));

    return (
        <Navbar className="top-0 pt-3">
            <NavBody>
                <Logo />
                <NavItems items={items} />
                <div className="relative z-20">{account}</div>
            </NavBody>

            <MobileNav>
                <MobileNavHeader>
                    <Logo />
                    <button
                        type="button"
                        aria-label={open ? "Close menu" : "Open menu"}
                        onClick={() => setOpen(!open)}
                        className="p-2 text-white"
                    >
                        {open ? <IconX /> : <IconMenu2 />}
                    </button>
                    {account}
                </MobileNavHeader>
                <MobileNavMenu isOpen={open} onClose={() => setOpen(false)}>
                    {items.map((item) => (
                        <Link
                            key={item.link}
                            href={item.link}
                            onClick={() => setOpen(false)}
                            className={item.active ? "text-white" : "text-neutral-400"}
                        >
                            {item.name}
                        </Link>
                    ))}
                </MobileNavMenu>
            </MobileNav>
        </Navbar>
    );
}