import type { ComponentProps } from "react";
import { LoaderCircle, Pencil, Trash2 } from "lucide-react";

import { cn } from "@/lib/utils/cn";

type AdminActionButtonProps = ComponentProps<"button"> & {
  variant: "edit" | "delete";
  isLoading?: boolean;
};

export default function AdminActionButton({
  variant,
  isLoading = false,
  className,
  children,
  type = "button",
  ...props
}: AdminActionButtonProps) {
  const Icon = isLoading ? LoaderCircle : variant === "edit" ? Pencil : Trash2;

  return (
    <button
      type={type}
      className={cn(
        "admin-action-button inline-flex h-[22px] items-center justify-center gap-1 rounded-[4px] border px-2 text-[11px] leading-none font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 disabled:cursor-not-allowed disabled:opacity-50",
        variant === "edit"
          ? "border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-300 hover:bg-blue-100 focus-visible:outline-blue-500"
          : "border-red-200 bg-red-50 text-red-700 hover:border-red-300 hover:bg-red-100 focus-visible:outline-red-500",
        className,
      )}
      {...props}
    >
      <Icon
        aria-hidden="true"
        className={cn("h-3 w-3 shrink-0", isLoading && "animate-spin")}
      />
      {children}
    </button>
  );
}
