/*This file contains the header section for the user profile page*/
"use client";

import {
    Check,
    ChevronLeft,
    CogIcon,
    Grid3X3,
    PawPrint,
    Star,
    Video
} from "lucide-react";
import Link from "next/link";

const tabs = [
    { href: "/profile", label: "Profile", Icon: Grid3X3 },
    { href: "/profile/videos", label: "Videos", Icon: Video },
    { href: "/profile/saved", label: "Saved", Icon: Star },
    { href: "/profile/liked", label: "Liked", Icon: PawPrint },
];



export default function ProfileHeader() {
    return (
        <main>
            <section className="flex justify-between" id="profile-header">
                <button>
                    <ChevronLeft />
                </button>

                <div className="font-bold flex items-center">
                    my_name_is_username

                    {/* Verrified check mark if user is verified, ml means margin left by 2 units */}
                    <div className="size-5 rounded-full bg-blue-500 inline-flex justify-center items-center text-white ml-2">
                        <Check size={16} />
                    </div>

                </div>

                <Link href="/settings">
                    <CogIcon />
                </Link>
            </section>

            <section className="flex justify-center mt-8" id="profile-avatar">
                <div className="size-35 p-1.5 rounded-full bg-linear-to-tr from-amber-500 to-rose-500">
                    <div className="size-32 p-1 rounded-full bg-white overflow-hidden">
                        <div className="size-30 rounded-full overflow-hidden aspect-square">
                            <img src="/images/tmp_profile.JPG" alt="Profile Picture" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </section>
            <section className="flex justify-center mt-4" id="profile-analytics">

            </section>
            <section className="text-center mt-2" id="profile-info">
                <h1 className="text-xl font-bold" id="profile-name">Monica</h1>
                <p className="text-gray-500" id="profile-title">Bussiness Account</p>
                <p id="profile-bio">Hi, i'm Monica! I run this house!</p>
                <p id="profile-contact">contact info</p> {/*eventually change to a contact button that opens a modal with contact info */}
            </section>

            <nav className="flex justify-center mt-4 gap-15" id="profile-navigation">
                {tabs.map((tab) => (
                    <Link href={tab.href} key={tab.label}>
                        <tab.Icon className="profile-tab" />
                    </Link>
                ))}
            </nav>
        </main>
    );
}