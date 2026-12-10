"use client";

import { Paperclip, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ChatInput() {
  return (
    <div className="border-t border-brand-border p-4">
      <div className="flex items-center gap-3 rounded-pill bg-brand-bg px-4 py-2.5">
        <button
          type="button"
          className="flex shrink-0 items-center text-muted-foreground"
          aria-label="Attach file"
        >
          <Paperclip className="size-4" />
        </button>
        <Input
          placeholder="Type a message…"
          className="h-auto flex-1 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0"
        />
        <Button
          size="icon-sm"
          className="size-8 shrink-0 rounded-full"
          aria-label="Send message"
        >
          <Send className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}
