import { Code2, Github, Heart, Linkedin, Mail, Twitter } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Docs", href: "#docs" },
  { label: "Blog", href: "#blog" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com",
    icon: Github,
    ocid: "footer.github_link",
  },
  {
    label: "Twitter",
    href: "https://twitter.com",
    icon: Twitter,
    ocid: "footer.twitter_link",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: Linkedin,
    ocid: "footer.linkedin_link",
  },
  {
    label: "Email",
    href: "mailto:hello@example.com",
    icon: Mail,
    ocid: "footer.email_link",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  )}`;

  return (
    <footer
      className="border-t border-border bg-card"
      data-ocid="footer"
      aria-label="Site footer"
    >
      {/* Main footer content */}
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <a
              href="/"
              className="flex items-center gap-2 text-foreground transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              aria-label="Home"
              data-ocid="footer.brand_link"
            >
              <Code2 className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="font-semibold tracking-tight text-base">
                MyApp
              </span>
            </a>
            <p className="max-w-xs text-sm text-muted-foreground leading-relaxed">
              Built for makers and developers who move fast and ship great
              products.
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation" data-ocid="footer.nav">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Product
            </p>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                    data-ocid={`footer.nav_${link.label.toLowerCase()}_link`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social links */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Connect
            </p>
            <ul className="flex items-center gap-1">
              {socialLinks.map(({ label, href, icon: Icon, ocid }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    data-ocid={ocid}
                    className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border bg-muted/40">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-6 py-4 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {year} MyApp. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with{" "}
            <Heart
              className="inline-block h-3 w-3 fill-current text-destructive"
              aria-label="love"
            />{" "}
            using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline hover:text-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              data-ocid="footer.caffeine_link"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
