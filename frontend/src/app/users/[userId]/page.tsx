"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { Trophy, Pencil } from "lucide-react";
import { TopNav } from "@/components/dashboard/top-nav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { usePublicProfile } from "@/hooks/use-public-profile";

export default function UserProfilePage() {
  const params = useParams<{ userId: string }>();
  const userId = params?.userId;
  const { data: session } = useSession();
  const { profile, badges, profileForbidden, isLoading, error } = usePublicProfile(userId);

  const isOwnProfile = !!userId && session?.user?.id === userId;
  const displayName = profile?.displayName || (isOwnProfile ? session?.user?.name : null) || "Member";

  return (
    <div className="min-h-screen bg-background flex flex-col font-base">
      <TopNav />
      <main className="flex-1 w-full max-w-[1100px] mx-auto p-4 md:p-8">
        {isLoading ? (
          <div className="flex justify-center py-24">
            <span className="loading loading-spinner loading-lg text-main"></span>
          </div>
        ) : error ? (
          <div className="border-4 border-border rounded-base bg-white p-8 text-center font-bold">
            Could not load this profile.
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="border-4 border-border rounded-base bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6">
              <Avatar className="h-28 w-28 border-4 border-border rounded-base bg-white">
                <AvatarImage
                  src={profile?.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${userId}`}
                  alt={displayName}
                />
                <AvatarFallback className="text-5xl font-black">
                  {displayName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-black font-heading tracking-tight text-black">
                  {displayName}
                </h1>
                {profile?.bio && <p className="mt-2 text-gray-700">{profile.bio}</p>}
                {profileForbidden && !isOwnProfile && (
                  <p className="mt-2 text-sm text-gray-500">
                    Profile details are not public yet. Badges are shown below.
                  </p>
                )}
              </div>

              {isOwnProfile && (
                <Button asChild>
                  <Link href="/profile">
                    <Pencil className="h-4 w-4 mr-2" />
                    Edit
                  </Link>
                </Button>
              )}
            </div>

            {/* Badges */}
            <section className="mt-10">
              <h2 className="flex items-center gap-2 text-2xl font-black font-heading mb-4">
                <Trophy className="h-6 w-6" />
                Badges ({badges.length})
              </h2>
              {badges.length === 0 ? (
                <p className="text-gray-500 font-bold">No badges yet.</p>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {badges.map((badge) => (
                    <div
                      key={badge.id}
                      title={badge.description}
                      className="border-2 border-black rounded-base bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                    >
                      <p className="font-black uppercase text-sm">{badge.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{badge.description}</p>
                      <p className="text-xs font-bold mt-2">{badge.points} pts</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
