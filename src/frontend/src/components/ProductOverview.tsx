import type { ReviewAnalysisResult } from "@/types/review";
import { BarChart2, CheckCircle, Clock, Package, Star } from "lucide-react";
import { motion } from "motion/react";

interface Props {
  data: ReviewAnalysisResult;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i <= Math.round(rating) ? "fill-warning text-warning" : "text-muted"}`}
          aria-hidden="true"
        />
      ))}
      <span className="ml-1.5 text-sm font-semibold text-foreground">
        {rating}
      </span>
    </div>
  );
}

export default function ProductOverview({ data }: Props) {
  const { product, aiScore, recommendation, priceListings } = data;
  const bestPrice = priceListings.find((p) => p.isBestDeal)?.priceINR;
  const avgRating =
    data.platformRatings.reduce((sum, p) => sum + p.rating, 0) /
    data.platformRatings.length;

  const recColor =
    recommendation === "Worth Buying" || recommendation === "Highly Recommended"
      ? "badge-success"
      : "badge-warning";

  return (
    <div className="card-elevated p-6" id="overview" data-ocid="product.card">
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        {/* Product Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="relative flex-shrink-0"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-32 w-32 rounded-2xl object-cover border border-white/10 shadow-lg"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/assets/images/placeholder.svg";
            }}
          />
          <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-foreground text-[10px] font-bold shadow-lg">
            AI
          </span>
        </motion.div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                  {product.category}
                </span>
                <span className="text-xs bg-muted/50 text-muted-foreground px-2 py-0.5 rounded-full border border-border">
                  {product.brand}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground leading-tight">
                {product.name}
              </h2>
              <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed max-w-xl">
                {product.description}
              </p>
              <div className="mt-3">
                <StarRating rating={Number.parseFloat(avgRating.toFixed(1))} />
              </div>
            </div>

            {/* Score block */}
            <div className="flex flex-col items-center gap-2 bg-accent/10 border border-accent/20 rounded-2xl px-5 py-4 min-w-[120px]">
              <div className="flex items-end gap-1">
                <span className="text-5xl font-display font-bold text-accent leading-none">
                  {aiScore.finalScore}
                </span>
                <span className="text-lg text-muted-foreground mb-1">/10</span>
              </div>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                AI Score
              </span>
              <span
                className={recColor}
                data-ocid="product.recommendation_badge"
              >
                {recommendation}
              </span>
            </div>
          </div>

          {/* Meta row */}
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <BarChart2 className="h-3.5 w-3.5" />
              {product.totalReviews.toLocaleString()} reviews analyzed
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="h-3.5 w-3.5 text-success" />
              {data.verifiedReviewPercentage}% verified
            </span>
            {bestPrice && (
              <span className="flex items-center gap-1.5">
                <Package className="h-3.5 w-3.5 text-warning" />
                Best price: ₹{bestPrice.toLocaleString("en-IN")}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              Analyzed: {product.analyzedOn}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
