import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

export default function ListingNotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h1 className="text-2xl font-bold">Property not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        This listing may have been removed or the link is incorrect.
      </p>
      <Button className="mt-6 rounded-pill" asChild>
        <Link href={ROUTES.listings}>Back to listings</Link>
      </Button>
    </div>
  );
}
