export interface ProductInfo {
  id: string;
  name: string;
  brand: string;
  model: string;
  category: string;
  image: string;
  description: string;
  totalReviews: number;
  analyzedOn: string;
}

export interface SentimentBreakdown {
  positive: number; // percentage
  negative: number;
  neutral: number;
}

export interface AspectSentiment {
  aspect: string;
  sentiment: "positive" | "negative" | "neutral";
  mentions: number;
}

export interface ProCon {
  text: string;
  mentions: number;
}

export interface AIScoreComponents {
  sentimentScore: number; // 0–1
  averageUserRating: number; // 0–1
  reviewVolumeScore: number; // 0–1
  verifiedReviewScore: number; // 0–1
  recencyScore: number; // 0–1
  priceValueScore: number; // 0–1
  finalScore: number; // 0–10
}

export type Recommendation =
  | "Highly Recommended"
  | "Worth Buying"
  | "Consider Alternatives"
  | "Not Recommended";

export interface PriceListing {
  platform: string;
  logo: string;
  priceINR: number;
  rating: number;
  availability: "In Stock" | "Out of Stock" | "Limited Stock";
  link: string;
  isBestDeal: boolean;
  deliveryInfo?: string;
}

export interface PlatformRating {
  platform: string;
  rating: number;
  reviewCount: number;
  verifiedPercentage: number;
}

export interface SentimentTimePoint {
  month: string;
  positive: number;
  negative: number;
  neutral: number;
}

export interface ReviewAnalysisResult {
  product: ProductInfo;
  sentiment: SentimentBreakdown;
  aspectSentiments: AspectSentiment[];
  pros: ProCon[];
  cons: ProCon[];
  summary: string;
  aiScore: AIScoreComponents;
  recommendation: Recommendation;
  priceListings: PriceListing[];
  platformRatings: PlatformRating[];
  authenticityScore: number; // 0–100
  authenticityLabel: string;
  sentimentTrend: SentimentTimePoint[];
  fakeReviewPercentage: number;
  verifiedReviewPercentage: number;
}
