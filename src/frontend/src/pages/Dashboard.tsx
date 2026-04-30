import { mockAnalysis } from "@/lib/mockData";
import type { ReviewAnalysisResult } from "@/types/review";
import {
  BarChart2,
  Shield,
  ShoppingCart,
  Star,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

import AIRatingCard from "@/components/AIRatingCard";
import AuthenticityScore from "@/components/AuthenticityScore";
import FinalRecommendation from "@/components/FinalRecommendation";
import PlatformRatingChart from "@/components/PlatformRatingChart";
import PriceComparisonTable from "@/components/PriceComparisonTable";
import ProductOverview from "@/components/ProductOverview";
import ProsConsCard from "@/components/ProsConsCard";
import ReviewSummaryCard from "@/components/ReviewSummaryCard";
import SearchBar from "@/components/SearchBar";
import SentimentChart from "@/components/SentimentChart";

interface DashboardProps {
  activeSection: string;
  onSectionChange: (id: string) => void;
}

function LoadingSkeleton() {
  return (
    <div
      className="space-y-5 animate-pulse"
      data-ocid="dashboard.loading_state"
    >
      <div className="card-elevated p-6 h-40 rounded-xl bg-muted/30" />
      <div className="card-elevated p-6 h-28 rounded-xl bg-muted/30" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card-elevated p-6 h-64 rounded-xl bg-muted/30" />
        <div className="card-elevated p-6 h-64 rounded-xl bg-muted/30" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card-elevated p-6 h-56 rounded-xl bg-muted/30" />
        <div className="card-elevated p-6 h-56 rounded-xl bg-muted/30" />
      </div>
      <div className="card-elevated p-6 h-40 rounded-xl bg-muted/30" />
    </div>
  );
}

const NAV_SECTIONS = [
  { id: "overview", label: "Overview", icon: BarChart2 },
  { id: "sentiment", label: "Sentiment", icon: TrendingUp },
  { id: "pricing", label: "Pricing", icon: ShoppingCart },
  { id: "authenticity", label: "Authenticity", icon: Shield },
  { id: "rating", label: "AI Rating", icon: Star },
];

export default function Dashboard({
  activeSection,
  onSectionChange,
}: DashboardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<ReviewAnalysisResult>(mockAnalysis);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSearch = (query: string) => {
    if (!query) return;
    setIsLoading(true);
    // Simulate NLP analysis delay
    setTimeout(() => {
      setData(mockAnalysis);
      setIsLoading(false);
    }, 2200);
  };

  const scrollTo = (id: string) => {
    onSectionChange(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="mx-auto max-w-7xl px-4 sm:px-6 py-8"
      ref={containerRef}
      data-ocid="dashboard.page"
    >
      {/* ── Section 1: Search ── */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-4 mb-8"
        id="search"
      >
        <div className="text-center mb-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
            Product Review Intelligence
          </h1>
          <p className="text-sm text-muted-foreground mt-1.5">
            NLP-powered analysis · Price comparison · AI rating out of 10
          </p>
        </div>
        <SearchBar
          onSearch={handleSearch}
          isLoading={isLoading}
          defaultValue="iPhone 15 128GB"
        />
        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/30 px-4 py-2 rounded-full border border-border">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Running NLP pipeline · Scraping reviews · Comparing prices…
          </div>
        )}
      </motion.div>

      {/* ── Section nav pills ── */}
      <div
        className="flex flex-wrap gap-2 mb-6"
        data-ocid="dashboard.section_nav"
      >
        {NAV_SECTIONS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => scrollTo(id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full border transition-smooth ${
              activeSection === id
                ? "bg-accent/15 border-accent/30 text-accent"
                : "bg-muted/20 border-border text-muted-foreground hover:text-foreground hover:bg-muted/40"
            }`}
            data-ocid={`dashboard.nav_${id}`}
          >
            <Icon className="h-3 w-3" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {/* ── Main content ── */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <LoadingSkeleton />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-5"
          >
            {/* ── Section 2: Product Overview ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <ProductOverview data={data} />
            </motion.div>

            {/* ── Section 3: AI Review Summary ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
            >
              <ReviewSummaryCard data={data} />
            </motion.div>

            {/* ── Sections 4 & 8: Sentiment + Platform Ratings ── */}
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              <SentimentChart data={data} />
              <PlatformRatingChart data={data} />
            </motion.div>

            {/* ── Section 5: Pros & Cons ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.13 }}
            >
              <ProsConsCard data={data} />
            </motion.div>

            {/* ── Sections 6 & 9: AI Rating + Authenticity ── */}
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
            >
              <AIRatingCard data={data} />
              <AuthenticityScore data={data} />
            </motion.div>

            {/* ── Section 7: Price Comparison ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.19 }}
            >
              <PriceComparisonTable data={data} />
            </motion.div>

            {/* ── Section 10: Final Recommendation ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
            >
              <FinalRecommendation data={data} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
