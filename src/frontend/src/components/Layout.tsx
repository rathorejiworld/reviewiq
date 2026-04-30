import {
  BarChart2,
  Brain,
  Shield,
  ShoppingCart,
  Star,
  TrendingUp,
} from "lucide-react";
import type { ReactNode } from "react";

interface NavItem {
  label: string;
  icon: ReactNode;
  id: string;
}

const navItems: NavItem[] = [
  {
    label: "Overview",
    icon: <BarChart2 className="h-4 w-4" />,
    id: "overview",
  },
  {
    label: "Sentiment",
    icon: <TrendingUp className="h-4 w-4" />,
    id: "sentiment",
  },
  {
    label: "Pricing",
    icon: <ShoppingCart className="h-4 w-4" />,
    id: "pricing",
  },
  {
    label: "Authenticity",
    icon: <Shield className="h-4 w-4" />,
    id: "authenticity",
  },
  { label: "AI Rating", icon: <Star className="h-4 w-4" />, id: "rating" },
];

interface LayoutProps {
  children: ReactNode;
  activeSection?: string;
  onSectionChange?: (id: string) => void;
}

export default function Layout({
  children,
  activeSection,
  onSectionChange,
}: LayoutProps) {
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  )}`;

  return (
    <div className="dark flex min-h-screen flex-col bg-background text-foreground">
      {/* Header */}
      <header
        className="sticky top-0 z-50 border-b border-border bg-card shadow-subtle"
        data-ocid="header"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 h-16">
          {/* Brand */}
          <div className="flex items-center gap-3" data-ocid="header.brand">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20 border border-accent/30">
              <Brain className="h-4 w-4 text-accent" aria-hidden="true" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-sm tracking-tight text-foreground">
                Review Intel
              </span>
              <span className="text-[10px] text-muted-foreground leading-none hidden sm:block">
                NLP-Powered Product Analysis
              </span>
            </div>
          </div>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onSectionChange?.(item.id)}
                type="button"
                data-ocid={`header.nav_${item.id}`}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth ${
                  activeSection === item.id
                    ? "bg-accent/15 text-accent"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right side badge */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/40 px-2.5 py-1 rounded-full border border-border">
              <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
              Live Analysis
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 min-w-0">{children}</main>

      {/* Footer */}
      <footer
        className="border-t border-border bg-card mt-8"
        data-ocid="footer"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Brain className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>
              © {new Date().getFullYear()} Review Intel. All rights reserved.
            </span>
          </div>
          <p>
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline underline-offset-2 transition-colors duration-200"
              data-ocid="footer.caffeine_link"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
