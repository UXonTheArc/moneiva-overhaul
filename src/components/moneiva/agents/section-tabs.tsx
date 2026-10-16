"use client"

import Link from "next/link"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AGENTS } from "@/lib/moneiva/agents-data"
import { AUTOMATIONS } from "@/lib/moneiva/automations-data"

const COUNT_CLASS = "ml-1 rounded-md bg-muted px-1.5 text-xs leading-[18px] text-muted-foreground"

/** Agents and Automations, the two halves of the Build section. Each tab is a link to its own page. */
export function SectionTabs({ active }: { active: "agents" | "automations" }) {
  return (
    <Tabs value={active} className="self-start">
      <TabsList aria-label="Agents sections">
        <TabsTrigger value="agents" asChild>
          <Link href="/agents">
            Agents<span className={COUNT_CLASS}>{AGENTS.length}</span>
          </Link>
        </TabsTrigger>
        <TabsTrigger value="automations" asChild>
          <Link href="/agents/automations">
            Automations<span className={COUNT_CLASS}>{AUTOMATIONS.filter((a) => a.status !== "archived").length}</span>
          </Link>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
