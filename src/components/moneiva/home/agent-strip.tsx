import Link from "next/link"
import { CalendarDays, Mail, Phone, PhoneOutgoing } from "lucide-react"

import { cn } from "@/lib/utils"
import { AGENTS, type Agent, type AgentKind } from "@/lib/moneiva/agents-data"
import { STATUS } from "@/components/moneiva/status"
import { Card } from "@/components/ui/card"

const KIND_ICON: Record<AgentKind, typeof Mail> = {
  email: Mail,
  inbound: Phone,
  outbound: PhoneOutgoing,
  files: CalendarDays,
}

/** What each tile says on Home, where it differs from the agent record. */
const HOME_TILE: Partial<Record<Agent["id"], { sub: string; needs: string }>> = {
  osd: { sub: "stopped at 7:10 AM", needs: "Check its phone number" },
  cat: { sub: "not running", needs: "" },
}

export function AgentStrip() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {AGENTS.map((a) => {
        const Icon = KIND_ICON[a.kind]
        const tile = HOME_TILE[a.id]
        const sub = tile?.sub ?? a.todayLabel
        const needs = tile ? tile.needs : a.needs
        const isError = a.status === "error"
        return (
          <Link key={a.id} href={`/agents/${a.id}`} className="group min-w-0">
            <Card className="h-full gap-1 px-4 py-3.5 shadow-none transition-colors group-hover:border-zinc-300 dark:group-hover:border-zinc-600">
              <div className="flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-1.5 text-[13px] text-muted-foreground">
                  <Icon className="size-3.5 flex-none" aria-hidden />
                  <span className="truncate">{a.name}</span>
                </span>
                <span className={cn("flex flex-none items-center gap-1.5 text-xs", a.status === "off" && "text-muted-foreground")}>
                  <i className={cn("size-2 rounded-full", STATUS[a.status].dot)} />
                  {STATUS[a.status].label}
                </span>
              </div>
              <span className="mt-0.5 text-[28px] font-semibold tracking-tight">{a.today}</span>
              <span className="text-[13px] text-muted-foreground">{sub}</span>
              {needs ? (
                <span
                  className={cn(
                    "text-[13px] font-medium",
                    isError ? "text-red-800 dark:text-red-300" : "text-amber-800 dark:text-amber-300"
                  )}
                >
                  {needs}
                </span>
              ) : (
                <span className="text-[13px] text-muted-foreground">Nothing waiting</span>
              )}
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
