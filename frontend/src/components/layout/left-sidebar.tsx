"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useCommunities } from "@/hooks/use-communities";
import { Compass, Plus, Shield } from "lucide-react";
import { useModerationRole } from "@/hooks/use-moderation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { 
  Tooltip, 
  TooltipContent, 
  TooltipTrigger 
} from "@/components/ui/tooltip";

const SidebarTooltip = ({ children, label }: { children: React.ReactNode; label: string }) => (
  <Tooltip delayDuration={0}>
    <TooltipTrigger asChild>
      {children}
    </TooltipTrigger>
    <TooltipContent 
      side="right" 
      sideOffset={10}
      hideArrow={true}
      className="bg-white text-black font-bold text-sm rounded-base border-2 border-border shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] px-3 py-1.5 animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
    >
      {label}
    </TooltipContent>
  </Tooltip>
);

export function LeftSidebar() {
  const { data: session } = useSession();
  const { communities } = useCommunities();
  const pathname = usePathname();
  const { canModerate } = useModerationRole();

  // Determine if we should show the sidebar on this page.
  // Hide on landing page (/)
  const isHidden = pathname === "/" || pathname?.startsWith("/login");

  const myCommunities = communities.filter(
    (c) => c.founderId === session?.user?.id || c.isMember
  );

  // Mobilde menü varsayılan olarak kapalı; üst menüdeki ☰ butonu
  // "sidebar:toggle" olayını gönderince açılıp kapanır.
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const toggle = () => setMobileOpen((open) => !open);
    window.addEventListener("sidebar:toggle", toggle);
    return () => window.removeEventListener("sidebar:toggle", toggle);
  }, []);

  // Sayfa değişince mobil menüyü kapat.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    // Menü görünürken içerik altında kalmasın diye body'ye sınıf ekle.
    // Boşluk sadece md (768px) ve üstünde veriliyor (globals.css).
    const visible = !!session && !isHidden;
    document.body.classList.toggle("has-sidebar", visible);
    return () => {
      document.body.classList.remove("has-sidebar");
    };
  }, [session, isHidden]);

  if (!session || isHidden) {
    return null;
  }

  return (
    <>
    {mobileOpen && (
      <button
        type="button"
        aria-label="Close menu"
        className="md:hidden fixed inset-0 z-[59] bg-black/40"
        onClick={() => setMobileOpen(false)}
      />
    )}
    <aside
      aria-label="Communities"
      className={`fixed left-0 top-0 bottom-0 w-20 bg-black border-r-4 border-border flex flex-col items-center py-4 gap-4 z-[60] overflow-y-auto custom-scrollbar transition-transform md:translate-x-0 ${
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      
      {/* Home / Discover Icon */}
      <SidebarTooltip label="Discover Communities">
        <Link href="/discover" aria-label="Discover communities" className="relative group">
          <div className="w-12 h-12 rounded-[24px] group-hover:rounded-[16px] bg-white transition-all duration-300 flex items-center justify-center border-2 border-transparent group-hover:border-white shadow-sm overflow-hidden">
            <div className="w-full h-full bg-main flex items-center justify-center">
              <Compass className="w-7 h-7 text-black fill-transparent stroke-[2.5]" />
            </div>
          </div>
        </Link>
      </SidebarTooltip>

      {/* Create Community Icon */}
      <SidebarTooltip label="Create Community">
        <Link href="/create-community" aria-label="Create a community" className="relative group mt-2">
          <div className="w-12 h-12 rounded-[24px] group-hover:rounded-[16px] bg-zinc-800 text-green-500 group-hover:bg-green-500 group-hover:text-white transition-all duration-300 flex items-center justify-center border-2 border-transparent">
            <Plus className="w-6 h-6 stroke-[3]" />
          </div>
        </Link>
      </SidebarTooltip>

      <div className="w-8 h-[2px] bg-white/20 rounded-full my-1" />

      {/* Community Icons */}
      {myCommunities.map((community) => (
        <SidebarTooltip key={community.id} label={community.name}>
          <Link 
            href={`/dashboard?tenantId=${community.tenantId || community.id}`}
            aria-label={community.name}
            className="relative group"
          >
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-2 h-0 group-hover:h-5 bg-white rounded-r-full transition-all duration-300" />
            <Avatar className="w-12 h-12 rounded-[24px] group-hover:rounded-[16px] transition-all duration-300 border-2 border-transparent group-hover:border-white object-cover bg-white">
              <AvatarImage src={community.logoUrl} alt={community.name} className="object-cover" />
              <AvatarFallback className="font-bold text-lg text-black bg-white">
                {community.name.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </Link>
        </SidebarTooltip>
      ))}

      {/* Moderasyon paneli: sadece ADMIN / SUPER_ADMIN görür */}
      {canModerate && <div className="w-8 h-[2px] bg-white/20 rounded-full my-1" />}
      {canModerate && (
        <SidebarTooltip label="Moderation">
          <Link href="/dashboard/moderation" aria-label="Moderation" className="relative group">
            <div className="w-12 h-12 rounded-[24px] group-hover:rounded-[16px] bg-zinc-800 text-yellow-400 group-hover:bg-yellow-400 group-hover:text-black transition-all duration-300 flex items-center justify-center">
              <Shield className="w-6 h-6 stroke-[2.5]" />
            </div>
          </Link>
        </SidebarTooltip>
      )}
    </aside>
    </>
  );
}
