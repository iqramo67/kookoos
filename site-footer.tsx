import logo from "@/assets/logo.png";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10 px-6 mt-10 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Kookoos" width={48} height={48} className="h-12 w-12 rounded-full object-cover" loading="lazy" />
          <span className="font-display text-xl text-primary">KOOKOOS TANZANIA</span>
        </div>
        <p>© {new Date().getFullYear()} Kookoos Fried Chicken. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="https://www.instagram.com/kookoos.tz" target="_blank" rel="noreferrer" className="hover:text-primary">Instagram</a>
          <a href="https://www.tiktok.com/@kookoos.tz" target="_blank" rel="noreferrer" className="hover:text-primary">TikTok</a>
        </div>
      </div>
    </footer>
  );
}
