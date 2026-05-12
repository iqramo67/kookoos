import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
  Star, MapPin, Clock, Phone, Flame, Users, Zap, Award,
  Instagram, Music2, Menu as MenuIcon, X, ArrowRight,
} from "lucide-react";
import heroBucket from "@/assets/hero-bucket.jpg";
import bucketImg from "@/assets/bucket.jpg";
import burgerImg from "@/assets/burger.jpg";
import wingsImg from "@/assets/wings.jpg";
import stripsImg from "@/assets/strips.jpg";
import catChickenFries from "@/assets/cat-chicken-fries.jpg";
import catSweetBananas from "@/assets/cat-sweet-bananas.jpg";
import catFamilySharing from "@/assets/cat-family-sharing.jpg";
import logo from "@/assets/logo.png";
import { locations, type Location } from "@/data/locations";
import { deals } from "@/data/deals";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kookoos Tanzania — Crispy Fried Chicken in Dar es Salaam" },
      {
        name: "description",
        content:
          "Tanzania's favourite fried chicken. Family deals, lunch combos and 7 branches across Dar es Salaam.",
      },
      { property: "og:title", content: "Kookoos — Tanzania's Favourite Fried Chicken" },
      { property: "og:description", content: "Crispy, juicy, golden. Tanzania's favourite chicken." },
    ],
  }),
  component: Home,
});

const menu = [
  { name: "Signature Bucket", desc: "8 pieces of golden, hand-breaded chicken.", price: "TSh 18,000", img: bucketImg },
  { name: "Fire Wings", desc: "Tossed in our house hot sauce.", price: "TSh 12,000", img: wingsImg },
  { name: "Kookoos Burger", desc: "Crispy fillet, slaw, signature sauce.", price: "TSh 9,500", img: burgerImg },
  { name: "Crispy Strips", desc: "Hand-cut tenders with two dips.", price: "TSh 11,000", img: stripsImg },
];

function Home() {
  const [navOpen, setNavOpen] = useState(false);
  const [selected, setSelected] = useState<Location | null>(null);
  const [active, setActive] = useState("home");

  const navItems = [
    { id: "home", label: "HOME" },
    { id: "menu", label: "MENU" },
    { id: "deals", label: "DEALS" },
    { id: "locations", label: "LOCATIONS" },
    { id: "about", label: "ABOUT US" },
    { id: "contact", label: "CONTACT" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <a href="#home" onClick={() => setActive("home")} className="flex items-center gap-2 shrink-0">
            <img src={logo} alt="Kookoos" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
            <span className="font-display text-xl text-primary tracking-wider hidden sm:inline">KOOKOOS</span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-xs font-bold tracking-widest">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActive(item.id)}
                className={`relative py-1 transition-colors hover:text-primary ${active === item.id ? "text-primary" : "text-foreground/80"}`}
              >
                {item.label}
                {active === item.id && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#deals"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2 text-xs font-bold tracking-wider hover:opacity-90 transition shadow-lg"
            >
              ORDER NOW <span aria-hidden>🛒</span>
            </a>
            <button
              type="button"
              onClick={() => setNavOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-md text-foreground hover:bg-secondary"
            >
              {navOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {navOpen && (
          <div className="lg:hidden border-t border-border bg-background">
            <nav className="flex flex-col px-5 py-3 gap-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => { setActive(item.id); setNavOpen(false); }}
                  className="py-3 text-sm font-bold tracking-widest border-b border-border/50 last:border-0"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#deals"
                onClick={() => setNavOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-xs font-bold tracking-wider"
              >
                ORDER NOW 🛒
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative pt-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBucket} alt="" aria-hidden className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 pt-10 pb-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-flame italic font-display text-3xl mb-2">Welcome to</p>
            <h1 className="text-7xl sm:text-8xl md:text-[7rem] leading-[0.9] text-cream tracking-wide">KOOKOOS</h1>
            <p className="mt-3 text-primary font-bold text-lg md:text-xl">
              Tanzania's Favourite Fried Chicken!
            </p>
            <p className="mt-5 text-sm text-muted-foreground max-w-md leading-relaxed">
              Kwa mauzo, nafasi za kuhifadhi, au sherehe za kuzaliwa tafadhali wasiliana
              moja kwa moja na tawi husika.
            </p>
            <p className="mt-3 text-sm text-muted-foreground max-w-md leading-relaxed">
              For any enquiries, bookings, or birthday parties please reach out to the desired branch.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#menu" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-bold tracking-wider hover:opacity-90 transition" style={{ boxShadow: "var(--shadow-glow)" }}>
                VIEW MENU <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#locations" className="inline-flex items-center gap-2 rounded-full border-2 border-primary text-primary px-6 py-3 text-sm font-bold tracking-wider hover:bg-primary/10 transition">
                FIND A BRANCH
              </a>
            </div>
          </div>
          <div className="relative aspect-square max-w-md mx-auto md:ml-auto">
            <img src={heroBucket} alt="Bucket of crispy fried chicken" width={1024} height={1024} className="w-full h-full object-contain drop-shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Branches */}
      <section id="locations" className="py-16 px-5 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-display italic text-flame text-2xl mb-1">Our</p>
          <h2 className="text-5xl md:text-6xl tracking-wide">BRANCHES</h2>
          <p className="mt-3 text-sm text-muted-foreground">Tap any branch for details, directions or to call.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {locations.map((loc) => (
            <button
              key={loc.id}
              type="button"
              onClick={() => setSelected(loc)}
              className="group text-left rounded-2xl bg-card border border-border overflow-hidden hover:border-primary hover:-translate-y-1 transition-all"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={loc.img} alt={loc.name} loading="lazy" width={1024} height={768} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
              </div>
              <div className="p-3.5 text-center">
                <h3 className="text-sm font-bold tracking-wide leading-tight">{loc.name}</h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">({loc.area})</p>
                <div className="mt-2 flex items-center justify-center gap-1 text-xs">
                  <span className="font-bold">{loc.rating}</span>
                  <Star className="h-3 w-3 fill-flame text-flame" />
                  <span className="text-muted-foreground">({loc.reviews})</span>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">{loc.service.join(" • ")}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Why Choose */}
      <section className="relative py-16 px-5 overflow-hidden" style={{ background: "var(--gradient-flame)" }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-4xl md:text-5xl text-brand-foreground tracking-wide mb-12">
            <span className="italic font-display text-2xl block opacity-80 mb-1">Why</span>
            CHOOSE KOOKOOS?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Flame, title: "FRESH & DELICIOUS", desc: "Always fresh, always tasty chicken made to perfection." },
              { icon: Award, title: "HIGHLY RATED", desc: "Loved by hundreds of customers across Tanzania." },
              { icon: Zap, title: "FAST SERVICE", desc: "Quick, friendly service every time you visit." },
              { icon: Users, title: "PERFECT FOR EVERYONE", desc: "Families, friends, parties — we've got you covered!" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center text-brand-foreground">
                <div className="mx-auto h-14 w-14 rounded-full bg-brand-foreground/15 backdrop-blur flex items-center justify-center mb-4">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-sm font-bold tracking-widest mb-2">{title}</h3>
                <p className="text-xs opacity-90 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Menu Categories */}
      <section className="py-16 px-5 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-3xl md:text-5xl tracking-wide">EXPLORE OUR MENU</h2>
          <div className="flex-1 h-px bg-border" />
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-5">
          {[
            { name: "KOOKOOS DEALS", img: bucketImg, brand: true, href: "#deals" },
            { name: "CHICKEN & FRIES", img: catChickenFries, brand: false, href: "#menu" },
            { name: "BURGERS COMBO", img: burgerImg, brand: true, href: "#menu" },
            { name: "SWEET BANANAS", img: catSweetBananas, brand: false, href: "#menu" },
            { name: "FAMILY SHARING", img: catFamilySharing, brand: true, href: "#deals" },
            { name: "FIRE WINGS", img: wingsImg, brand: false, href: "#menu" },
          ].map((cat) => (
            <a
              key={cat.name}
              href={cat.href}
              className="group relative block rounded-2xl overflow-hidden border border-border hover:border-primary transition-all hover:-translate-y-1"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className={`relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden ${cat.brand ? "" : "bg-cream"}`}
                style={cat.brand ? { background: "var(--gradient-flame)" } : undefined}>
                {cat.brand && (
                  <span
                    aria-hidden
                    className="absolute -left-4 top-1/2 -translate-y-1/2 font-display text-[7rem] sm:text-[9rem] leading-none text-brand-foreground/20 select-none"
                  >
                    KOO
                  </span>
                )}
                <img
                  src={cat.img}
                  alt={cat.name}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className={`absolute inset-0 w-full h-full object-contain p-2 sm:p-4 group-hover:scale-105 transition duration-700 ${cat.brand ? "drop-shadow-2xl" : ""}`}
                />
              </div>
              <div className="px-3 py-3 sm:py-4 text-center bg-card">
                <h3 className="text-xs sm:text-base font-bold tracking-widest">{cat.name}</h3>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-16 px-5 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-display italic text-flame text-2xl mb-1">Our</p>
          <h2 className="text-5xl md:text-6xl tracking-wide">MENU</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {menu.map((item) => (
            <article key={item.name} className="group rounded-2xl overflow-hidden bg-card border border-border hover:border-primary transition" style={{ boxShadow: "var(--shadow-card)" }}>
              <div className="aspect-square overflow-hidden">
                <img src={item.img} alt={item.name} loading="lazy" width={1024} height={1024} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
              </div>
              <div className="p-4">
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <span className="text-primary font-bold text-sm whitespace-nowrap">{item.price}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{item.desc}</p>
                <button
                  type="button"
                  onClick={() => toast.success(`${item.name} added!`, { description: "Call your nearest branch to confirm your order." })}
                  className="w-full rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider py-2 hover:bg-primary hover:text-primary-foreground transition"
                >
                  ADD TO ORDER
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Deals */}
      <section id="deals" className="py-16 px-5 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="font-display italic text-flame text-2xl mb-1">Today's</p>
            <h2 className="text-5xl md:text-6xl tracking-wide">DEALS & OFFERS</h2>
            <p className="mt-3 text-sm text-muted-foreground max-w-xl mx-auto">
              Fresh combos at every branch. No coupons needed — just walk in or call ahead.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {deals.map((deal) => (
              <article
                key={deal.name}
                className="relative rounded-2xl bg-card border border-border p-6 hover:border-primary transition"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <span className="absolute -top-3 left-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
                  {deal.tag}
                </span>
                <h3 className="text-2xl mt-2 mb-2 tracking-wide">{deal.name}</h3>
                <p className="text-xs text-muted-foreground mb-5 min-h-[3rem]">{deal.desc}</p>
                <div className="flex items-end justify-between pt-4 border-t border-border">
                  <span className="text-2xl font-display text-primary">{deal.price}</span>
                  <span className="text-[10px] font-bold text-flame bg-flame/15 rounded-full px-3 py-1 tracking-wider">
                    {deal.save}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toast.success("Deal saved!", { description: `Show this at the counter to claim "${deal.name}".` })}
                  className="mt-4 w-full rounded-full border border-primary text-primary text-xs font-bold tracking-widest py-2 hover:bg-primary hover:text-primary-foreground transition"
                >
                  CLAIM DEAL
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 px-5">
        <div className="max-w-4xl mx-auto text-center">
          <img src={logo} alt="" aria-hidden className="h-24 w-24 mx-auto mb-5 rounded-full object-cover" />
          <p className="font-display italic text-flame text-2xl mb-1">Our</p>
          <h2 className="text-5xl md:text-6xl tracking-wide mb-6">STORY</h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Kookoos started with a simple obsession: the perfect piece of fried chicken.
            Crunchy crust, tender inside, seasoned just right. From our first counter
            to seven bustling branches across Dar es Salaam today, we've stayed true
            to that obsession — one golden bite at a time.
          </p>
        </div>
      </section>

      {/* Follow us */}
      <section className="py-12 px-5 border-t border-border bg-card/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl tracking-widest mb-6">FOLLOW US</h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/kookoos.tz/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-card border border-border px-5 py-3 hover:border-primary transition group"
            >
              <span className="h-10 w-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)" }}>
                <Instagram className="h-5 w-5 text-white" />
              </span>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Instagram</p>
                <p className="text-sm font-bold">@kookoos.tz</p>
              </div>
            </a>
            <a
              href="https://www.tiktok.com/@kookoos.tz"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-card border border-border px-5 py-3 hover:border-primary transition group"
            >
              <span className="h-10 w-10 rounded-xl bg-foreground flex items-center justify-center">
                <Music2 className="h-5 w-5 text-background" />
              </span>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">TikTok</p>
                <p className="text-sm font-bold">@kookoos.tz</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 px-5 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl tracking-wide">GET IN TOUCH</h2>
          <p className="mt-2 text-sm text-muted-foreground">Send us a message and we'll get back to you.</p>
        </div>
        <ContactForm />
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10 px-5 bg-card/30">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src={logo} alt="" aria-hidden width={40} height={40} className="h-10 w-10 rounded-full object-cover" loading="lazy" />
              <span className="font-display text-xl text-primary tracking-wider">KOOKOOS</span>
            </div>
            <p className="text-xs text-muted-foreground">Tanzania's Favourite Fried Chicken!</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-primary font-bold mb-3">Quick Links</p>
            <ul className="space-y-1.5 text-muted-foreground">
              <li><a href="#home" className="hover:text-primary">Home</a></li>
              <li><a href="#menu" className="hover:text-primary">Menu</a></li>
              <li><a href="#locations" className="hover:text-primary">Locations</a></li>
              <li><a href="#about" className="hover:text-primary">About Us</a></li>
              <li><a href="#contact" className="hover:text-primary">Contact</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-primary font-bold mb-3">Contact Us</p>
            <p className="text-xs text-muted-foreground mb-3">
              For enquiries, bookings, or birthday parties please reach out to the desired branch.
            </p>
            <a href="tel:+255750950918" className="inline-flex items-center gap-2 text-primary font-bold">
              <Phone className="h-4 w-4" /> 0750 950 918
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Kookoos Restaurant. All Rights Reserved.
        </p>
      </footer>

      {/* Branch detail dialog */}
      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-lg">
          {selected && (
            <>
              <div className="-m-6 mb-0 aspect-[16/10] overflow-hidden rounded-t-lg">
                <img src={selected.img} alt={selected.name} className="w-full h-full object-cover" />
              </div>
              <DialogHeader className="pt-4">
                <DialogTitle className="text-2xl tracking-wide">{selected.name}</DialogTitle>
                <DialogDescription className="text-sm">
                  {selected.area} · {selected.service.join(" • ")}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-flame text-flame" />
                  <span className="font-bold">{selected.rating}</span>
                  <span className="text-muted-foreground">({selected.reviews} reviews)</span>
                  {selected.price && <span className="ml-2 text-muted-foreground">· {selected.price}</span>}
                </div>
                {selected.address && (
                  <div className="flex items-start gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                    <span>{selected.address}</span>
                  </div>
                )}
                <div className="flex items-start gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                  <span>{selected.hours}</span>
                </div>
                <blockquote className="mt-3 pt-3 border-t border-border italic text-foreground/80">
                  "{selected.quote}"
                </blockquote>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={`tel:${selected.phone.replace(/\s/g, "")}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2.5 text-xs font-bold tracking-widest hover:opacity-90 transition"
                >
                  <Phone className="h-4 w-4" /> CALL {selected.phone}
                </a>
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(selected.name + " " + selected.area)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-xs font-bold tracking-widest hover:border-primary hover:text-primary transition"
                >
                  <MapPin className="h-4 w-4" /> DIRECTIONS
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ContactForm() {
  const [loading, setLoading] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
          setLoading(false);
          toast.success("Message sent!", { description: "Asante! We'll get back to you shortly." });
          (e.target as HTMLFormElement).reset();
        }, 600);
      }}
      className="rounded-2xl bg-card border border-border p-6 space-y-4"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <Input required name="name" placeholder="Your name" />
        <Input required type="email" name="email" placeholder="you@email.com" />
      </div>
      <Input name="subject" placeholder="Subject (e.g. Birthday booking)" />
      <Textarea required name="message" placeholder="Tell us how we can help…" rows={4} />
      <Button type="submit" disabled={loading} className="w-full font-bold tracking-widest">
        {loading ? "SENDING…" : "SEND MESSAGE"}
      </Button>
    </form>
  );
}
