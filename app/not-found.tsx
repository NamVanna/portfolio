import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-start justify-center pt-24">
      <p className="eyebrow">404 · Not found</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">This route doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-md text-muted">The page you&apos;re looking for may have moved or never existed.</p>
      <Button href="/" variant="secondary" className="mt-8">
        <ArrowLeft aria-hidden />
        Back home
      </Button>
    </section>
  );
}
