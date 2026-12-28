import { Clock, Mail, MapPin, Menu, Phone } from 'lucide-react';
import { useId } from 'react';
import { telHref, type SiteConfig } from '@/config/schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Textarea } from '@/components/ui/textarea';
import { HeroArt } from './HeroArt';

const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#area', label: 'Service area' },
  { href: '#contact', label: 'Contact' },
];

export function LandingPage({ site }: { site: SiteConfig }) {
  const tel = telHref(site.phone);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-background focus:px-4 focus:py-2 focus:shadow-lg">
        Skip to content
      </a>
      {site.demo && (
        <p className="bg-foreground px-4 py-2 text-center text-sm text-background" role="note">
          Demo site: fictional business. The name, phone number and address are placeholders.
        </p>
      )}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <a href="#main" className="text-lg font-extrabold tracking-tight">
            {site.name}
          </a>
          <nav aria-label="Main" className="hidden items-center gap-8 text-sm font-medium md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="rounded hover:text-primary">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <a href={tel}>
                <Phone aria-hidden="true" /> {site.phone}
              </a>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu">
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetTitle>Menu</SheetTitle>
                <SheetDescription className="sr-only">Site sections and phone number</SheetDescription>
                <nav aria-label="Mobile" className="mt-6 flex flex-col gap-4 text-lg">
                  {NAV.map((n) => (
                    <SheetClose asChild key={n.href}>
                      <a href={n.href}>{n.label}</a>
                    </SheetClose>
                  ))}
                  <a href={tel} className="font-bold text-primary">
                    Call {site.phone}
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section aria-labelledby="hero-title" className="border-b border-border">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:py-24">
            <div className="reveal">
              <h1 id="hero-title" className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-balance lg:text-6xl">
                {site.tagline}
              </h1>
              <p className="mb-8 max-w-[50ch] text-lg text-muted-foreground">
                {site.name} serves {site.address.city} and nearby areas. Call or email to book a visit.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href={tel}>
                    <Phone aria-hidden="true" /> Call {site.phone}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={`mailto:${site.email}`}>
                    <Mail aria-hidden="true" /> Email us
                  </a>
                </Button>
              </div>
            </div>
            <HeroArt />
          </div>
        </section>

        {site.highlights.length > 0 && (
          <section aria-label="Highlights" className="border-b border-border bg-surface">
            <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-3 px-4 py-6 text-sm font-semibold">
              {site.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
        )}

        <section id="services" aria-labelledby="services-title" className="py-20">
          <div className="mx-auto max-w-6xl px-4">
            <h2 id="services-title" className="mb-10 text-3xl font-extrabold tracking-tight">
              Services
            </h2>
            <ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {site.services.map((s) => (
                <li key={s.name} className="bg-background p-6">
                  <h3 className="mb-2 text-lg font-bold">{s.name}</h3>
                  <p className="text-sm text-muted-foreground">{s.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="area" aria-labelledby="area-title" className="border-y border-border bg-surface py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2">
            <div>
              <h2 id="area-title" className="mb-4 text-3xl font-extrabold tracking-tight">
                Service area
              </h2>
              <ul className="grid grid-cols-2 gap-2">
                {site.serviceArea.map((a) => (
                  <li key={a} className="flex items-center gap-2">
                    <MapPin aria-hidden="true" className="size-4 text-primary" /> {a}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-3xl font-extrabold tracking-tight">Hours</h2>
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                {site.hours.map((h) => (
                  <div key={h.days} className="contents">
                    <dt className="flex items-center gap-2 font-semibold">
                      <Clock aria-hidden="true" className="size-4 text-primary" /> {h.days}
                    </dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2">
            <div>
              <h2 id="contact-title" className="mb-4 text-3xl font-extrabold tracking-tight">
                Contact
              </h2>
              <address className="space-y-2 not-italic">
                <p>
                  <a className="font-bold text-primary underline-offset-4 hover:underline" href={tel}>
                    {site.phone}
                  </a>
                </p>
                <p>
                  <a className="underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </p>
                <p>
                  {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
                </p>
              </address>
            </div>
            {site.quoteFormAction ? <QuoteForm action={site.quoteFormAction} /> : null}
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface py-10 text-sm">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 md:flex-row md:justify-between">
          <p className="font-bold">{site.name}</p>
          {site.license && (
            <p>
              License {site.license.number}, {site.license.authority}
            </p>
          )}
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </footer>
    </>
  );
}

function QuoteForm({ action }: { action: string }) {
  const id = useId();
  return (
    <form action={action} method="post" className="space-y-4" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-2xl font-bold">
        Request a quote
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${id}-name`}>Name</Label>
          <Input id={`${id}-name`} name="name" autoComplete="name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${id}-phone`}>Phone</Label>
          <Input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${id}-msg`}>What do you need?</Label>
        <Textarea id={`${id}-msg`} name="message" rows={4} />
      </div>
      <Button type="submit" size="lg" className="w-full">
        Send request
      </Button>
    </form>
  );
}
