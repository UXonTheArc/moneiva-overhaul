import { ModeToggle } from "@/components/mode-toggle";
import { DemoForm } from "@/components/demo-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between border-b px-6 py-4">
        <span className="font-semibold">shadcn/ui Starter</span>
        <ModeToggle />
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-16">
        <section className="flex flex-col gap-4">
          <Badge variant="secondary">Next.js · Tailwind v4 · shadcn/ui</Badge>
          <h1 className="text-4xl font-semibold tracking-tight">
            Start building.
          </h1>
          <p className="text-muted-foreground max-w-prose">
            Edit <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">src/app/page.tsx</code>{" "}
            to get going, and add components with{" "}
            <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">npx shadcn@latest add</code>.
          </p>
        </section>

        <section className="flex flex-wrap gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="link">Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Hello from a dialog</DialogTitle>
                <DialogDescription>
                  Accessible, keyboard-friendly and themed with your CSS variables.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button>Got it</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </section>

        <Separator />

        <section className="max-w-sm">
          <DemoForm />
        </section>
      </main>
    </div>
  );
}
