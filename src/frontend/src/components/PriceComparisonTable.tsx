import type { ReviewAnalysisResult } from "@/types/review";
import { ExternalLink, Package, Star, Zap } from "lucide-react";
import { motion } from "motion/react";

interface Props {
  data: ReviewAnalysisResult;
}

const AVAILABILITY_STYLES: Record<string, string> = {
  "In Stock": "badge-success",
  "Limited Stock": "badge-warning",
  "Out of Stock": "badge-destructive",
};

export default function PriceComparisonTable({ data }: Props) {
  const best = data.priceListings.find((p) => p.isBestDeal);

  return (
    <div className="card-elevated p-6" id="pricing" data-ocid="pricing.card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
          <Package className="h-4 w-4 text-accent" aria-hidden="true" />
          Price Comparison
        </h3>
        {best && (
          <span
            className="badge-success flex items-center gap-1.5"
            data-ocid="pricing.best_deal_badge"
          >
            <Zap className="h-3 w-3" aria-hidden="true" />
            Best: ₹{best.priceINR.toLocaleString("en-IN")}
          </span>
        )}
      </div>

      {/* Table header */}
      <div className="hidden sm:grid grid-cols-[1fr_auto_auto_auto_auto] gap-3 px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        <span>Platform</span>
        <span className="text-right">Price</span>
        <span className="text-center">Rating</span>
        <span className="text-center">Availability</span>
        <span className="text-center">Buy</span>
      </div>

      <div className="space-y-2" data-ocid="pricing.list">
        {data.priceListings.map((listing, i) => (
          <motion.div
            key={listing.platform}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className={`flex flex-col sm:grid sm:grid-cols-[1fr_auto_auto_auto_auto] items-start sm:items-center gap-3 rounded-xl px-4 py-3 border transition-smooth ${
              listing.isBestDeal
                ? "border-warning/40 bg-warning/5 shadow-sm"
                : "border-border bg-muted/20 hover:bg-muted/40"
            }`}
            data-ocid={`pricing.item.${i + 1}`}
          >
            {/* Platform */}
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${
                  listing.isBestDeal
                    ? "bg-warning/20 text-warning"
                    : "bg-muted text-muted-foreground"
                }`}
                aria-hidden="true"
              >
                {listing.logo}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-foreground">
                    {listing.platform}
                  </span>
                  {listing.isBestDeal && (
                    <span className="text-[10px] bg-warning/20 text-warning px-1.5 py-0.5 rounded font-semibold border border-warning/30">
                      BEST DEAL
                    </span>
                  )}
                </div>
                {listing.deliveryInfo && (
                  <span className="text-[10px] text-muted-foreground">
                    {listing.deliveryInfo}
                  </span>
                )}
              </div>
            </div>

            {/* Price */}
            <span
              className={`text-base font-bold sm:text-right ${
                listing.isBestDeal ? "text-warning" : "text-foreground"
              }`}
            >
              ₹{listing.priceINR.toLocaleString("en-IN")}
            </span>

            {/* Rating */}
            <span className="flex items-center gap-1 text-sm">
              <Star
                className="h-3.5 w-3.5 fill-warning text-warning"
                aria-hidden="true"
              />
              <span className="font-semibold text-foreground">
                {listing.rating}
              </span>
            </span>

            {/* Availability */}
            <span
              className={
                AVAILABILITY_STYLES[listing.availability] ?? "badge-warning"
              }
            >
              {listing.availability}
            </span>

            {/* Buy button */}
            <a
              href={listing.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-smooth ${
                listing.isBestDeal
                  ? "bg-warning text-warning-foreground hover:bg-warning/80"
                  : "bg-accent/15 text-accent hover:bg-accent/25 border border-accent/20"
              }`}
              data-ocid={`pricing.buy_link.${i + 1}`}
              aria-label={`Buy ${listing.platform} for ₹${listing.priceINR.toLocaleString("en-IN")}`}
            >
              Buy Now
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
