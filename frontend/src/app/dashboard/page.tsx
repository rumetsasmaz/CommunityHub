"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CreatePostInput } from "@/components/dashboard/create-post-input";
import { PostCard } from "@/components/dashboard/post-card";
import { RightSidebar } from "@/components/dashboard/right-sidebar";

import { useActivityFeed } from "@/hooks/use-activity-feed";
import { useCommunities } from "@/hooks/use-communities";
import { useTenantContext } from "@/components/providers/tenant-provider";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { data: session } = useSession();
  const { communities, isLoading: communitiesLoading } = useCommunities();
  const { tenantId: currentTenantId, setTenantId } = useTenantContext();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tenantIdFromUrl = searchParams.get("tenantId");
  
  const {
    posts, isLoading, error, hasMore, isLoadingMore, loadMore,
    createPost, toggleLike, deletePost, editPost,
  } = useActivityFeed();

  // Sync URL tenantId to context
  useEffect(() => {
    if (tenantIdFromUrl && tenantIdFromUrl !== currentTenantId) {
      setTenantId(tenantIdFromUrl);
    }
  }, [tenantIdFromUrl, currentTenantId, setTenantId]);

  // Kullanıcının kurucusu ya da üyesi olduğu ilk topluluk (yoksa undefined)
  const myCommunity = communities.find(
    (c) => c.founderId === session?.user?.id || c.isMember
  );
  const hasTenant = Boolean(tenantIdFromUrl || currentTenantId);

  useEffect(() => {
    if (!communitiesLoading && !tenantIdFromUrl) {
      if (myCommunity) {
        router.replace(`/dashboard?tenantId=${myCommunity.tenantId || myCommunity.id}`);
      }
    }
  }, [myCommunity, communitiesLoading, tenantIdFromUrl, router]);

  // Seçili topluluk yoksa akış isteği hiç atılmaz; sonsuz "Loading feed..." yerine
  // ya yönlendirmeyi bekleriz ya da topluluğu olmayan kullanıcıya yol gösteririz.
  if (!hasTenant) {
    if (communitiesLoading || myCommunity) {
      return (
        <div className="text-center py-8 text-muted-foreground">
          Loading dashboard...
        </div>
      );
    }
    return (
      <div className="max-w-xl mx-auto text-center py-16 flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold">You are not in a community yet</h2>
        <p className="text-muted-foreground">
          Join a community or create your own to see its activity feed here.
        </p>
        <Button asChild>
          <Link href="/discover">Discover communities</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-20">
      
      {/* Main Feed Column */}
      <div className="lg:col-span-8 xl:col-span-9 flex flex-col">
        <CreatePostInput onPost={createPost} />
        
        {/* Posts List */}
        <div className="flex flex-col gap-2">
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground flex items-center justify-center gap-2">
              <span className="loading loading-spinner loading-sm"></span> Loading feed...
            </div>
          ) : error ? (
            <div className="text-center py-8 text-red-500">
              Failed to load activity feed.
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No posts yet. Be the first to write something!
            </div>
          ) : (
            <>
              {posts.map((post) => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  onLike={() => toggleLike(post.id, post.isLikedByMe || false)} 
                  onDelete={() => deletePost(post.id)}
                  onEdit={(newContent) => editPost(post.id, newContent)}
                />
              ))}
              
              {/* Sonraki sayfa ya da akışın sonu */}
              {hasMore ? (
                <div className="flex justify-center py-6">
                  <Button variant="neutral" onClick={loadMore} disabled={isLoadingMore}>
                    {isLoadingMore ? "Loading..." : "Load more"}
                  </Button>
                </div>
              ) : (
                <div className="text-center text-muted-foreground text-sm py-8">
                  You've caught up with all the latest activity!
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Right Sidebar Column */}
      <div className="lg:col-span-4 xl:col-span-3">
        <div className="sticky top-[88px]">
          <RightSidebar />
        </div>
      </div>
      
    </div>
  );
}
