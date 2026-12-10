"use client";

import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";

import { AgentCard } from "@/components/agents/agent-card";
import type { Agent } from "@/types";
import { fadeVariants, staggerContainerVariants } from "@/lib/motion";

interface AgentCardsGridProps {
  agents: Agent[];
}

export function AgentCardsGrid({ agents }: AgentCardsGridProps) {
  return (
    <AnimatePresence mode="wait">
      {agents.length === 0 ? (
        <motion.div
          key="empty"
          variants={fadeVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-brand-border px-6 text-center"
        >
          <p className="text-sm font-semibold">No agents found</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Try a different search term.
          </p>
        </motion.div>
      ) : (
        <motion.div
          key="grid"
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
