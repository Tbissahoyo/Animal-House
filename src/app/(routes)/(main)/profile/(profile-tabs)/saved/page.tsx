import { Check, ChevronLeft, CogIcon, Grid3X3, PawPrint, Star, Video } from "lucide-react";
import Link from "next/link";
import PostsGrid from "@/app/components/PostsGrid";
import ProfileHeader from "@/app/components/ProfileHeader";

export default function saved() {
    return (
        <main>
            <ProfileHeader />
            <h1>saved</h1>
            <section className="flex justify-center mt-4" id="profile-posts">
                <PostsGrid posts={[]} />
            </section>

        </main>

    );
}