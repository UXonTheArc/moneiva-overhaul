import { Suspense } from "react"

import { AutomationsList } from "@/components/moneiva/agents/automations-list"
import { Page } from "@/components/moneiva/page-header"

export default function AutomationsPage() {
  return (
    <Page title="Agents">
      <Suspense>
        <AutomationsList />
      </Suspense>
    </Page>
  )
}
