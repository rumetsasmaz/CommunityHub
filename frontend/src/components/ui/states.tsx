import { AlertTriangle, Inbox } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Listeler için ortak "yükleniyor" görünümü: birkaç gri iskelet satırı.
export function LoadingState({
  rows = 3,
  className,
}: {
  rows?: number;
  className?: string;
}) {
  return (
    <div className={cn("space-y-4", className)} aria-busy="true" aria-live="polite">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-20 w-full border-2 border-black rounded-base bg-gray-200" />
      ))}
    </div>
  );
}

// Ortak hata kutusu. onRetry verilirse "Try again" butonu çıkar.
export function ErrorState({
  message = "Something went wrong.",
  onRetry,
  className,
}: {
  message?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center gap-3 p-6 border-4 border-black rounded-base bg-red-100 text-center",
        className,
      )}
    >
      <AlertTriangle className="h-8 w-8 text-red-600" />
      <p className="font-bold text-sm">{message}</p>
      {onRetry && (
        <Button size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}

// Ortak "henüz bir şey yok" kutusu.
export function EmptyState({
  title = "Nothing here yet.",
  description,
  action,
  icon,
  className,
}: {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "col-span-full flex flex-col items-center gap-2 p-10 bg-white border-4 border-dashed border-black rounded-base text-center",
        className,
      )}
    >
      {icon ?? <Inbox className="h-8 w-8 text-gray-400" />}
      <p className="font-black uppercase text-sm">{title}</p>
      {description && <p className="text-xs text-gray-500">{description}</p>}
      {action}
    </div>
  );
}
