// app/components/Nav.js
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const tabs = [
    { href: "/", label: "Home", icon: "/images/dog-house.png" },
    { href: "/search", label: "Search", icon: "/images/nav_search.png" },
    { href: "/create", label: "Create", icon: "/images/nav_files.png" },
    { href: "/profile", label: "Profile", icon: "/images/dog-house.png" },
];

export default function MainNavigation() {
    const pathname = usePathname();

    return (
        <nav className="navigation-bar" aria-label="Sliding navigation bar">
            <span className="navigation-overlay" aria-hidden="true">
                <img className="paw-overlay" src="/images/paw.png" alt="" />
            </span>
            {tabs.map((tab) => (
                <Link
                    key={tab.href}
                    href={tab.href}
                    className="navigation-tab"
                    aria-current={pathname === tab.href ? "page" : undefined}
                >
                    <Image src={tab.icon}  width={40} height={40} alt={tab.label}/>
                </Link>
            ))}
        </nav>
    );
}