"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

interface CrmErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function CrmError({ error, reset }: CrmErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h2 className="text-lg font-semibold">Something went wrong</h2>
      <p className="max-w-md text-sm text-muted-foreground">
        An unexpected error occurred while loading this page. Please try again.
      </p>
      <Button onClick={reset} className="rounded-pill">
        Try again
      </Button>
    </div>
  );
}
