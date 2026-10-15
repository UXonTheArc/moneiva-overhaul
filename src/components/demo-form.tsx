"use client"

import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function DemoForm() {
  return (
    <Card>
      <form
        className="flex flex-col gap-6"
        onSubmit={(e) => {
          e.preventDefault()
          const email = new FormData(e.currentTarget).get("email")
          toast.success("Subscribed", { description: `${email} is on the list.` })
        }}
      >
        <CardHeader>
          <CardTitle>Stay in the loop</CardTitle>
          <CardDescription>A card, input, label, button and toast working together.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" required />
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full">Subscribe</Button>
        </CardFooter>
      </form>
    </Card>
  )
}
