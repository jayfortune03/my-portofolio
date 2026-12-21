"use client";

import { MessageSquare } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

const PortfolioAssistant = dynamic(() => import("./PortfolioAssistant"), { ssr: false });

export function AssistantLauncher() {
  const [isOpen, setIsOpen] = useState(false);

  if (isOpen) {
    return <PortfolioAssistant onClose={() => setIsOpen(false)} />;
  }

  return (
    <button
      type="button"
      onClick={() => setIsOpen(true)}
      aria-label="Open Ask me chat"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-[10px] border border-border bg-card px-4 text-[15px] font-medium text-foreground shadow-lg shadow-black/20 transition-colors hover:border-primary hover:text-primary"
    >
      <MessageSquare className="size-5" aria-hidden="true" />
      <span className="hidden sm:inline">Ask me</span>
    </button>
  );
}
