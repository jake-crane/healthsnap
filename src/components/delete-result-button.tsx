"use client";

import { useTransition } from "react";
import { deleteResult } from "@/app/dashboard/actions";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export function DeleteResultButton({ resultId }: { resultId: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-6 shrink-0"
      disabled={isPending}
      onClick={() => startTransition(() => deleteResult(resultId))}
      aria-label="Delete result"
    >
      <X className="size-3.5" />
    </Button>
  );
}
