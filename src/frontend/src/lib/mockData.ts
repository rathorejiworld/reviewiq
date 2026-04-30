import type { ReviewAnalysisResult } from "@/types/review";

export const mockAnalysis: ReviewAnalysisResult = {
  product: {
    id: "iphone-15-128gb",
    name: "Apple iPhone 15 128GB",
    brand: "Apple",
    model: "iPhone 15",
    category: "Smartphones",
    image: "/assets/generated/iphone15-hero.dim_400x400.jpg",
    description:
      "Apple iPhone 15 with 6.1-inch Super Retina XDR display, A16 Bionic chip, 48MP main camera, Dynamic Island, and USB-C connectivity.",
    totalReviews: 12847,
    analyzedOn: "April 30, 2026",
  },

  sentiment: {
    positive: 72,
    negative: 18,
    neutral: 10,
  },

  aspectSentiments: [
    { aspect: "Battery Life", sentiment: "positive", mentions: 3210 },
    { aspect: "Display Quality", sentiment: "positive", mentions: 2870 },
    { aspect: "Camera", sentiment: "positive", mentions: 2540 },
    { aspect: "Design & Build", sentiment: "positive", mentions: 2190 },
    { aspect: "Performance", sentiment: "positive", mentions: 1980 },
    { aspect: "Heating", sentiment: "negative", mentions: 1450 },
    { aspect: "Price", sentiment: "neutral", mentions: 1320 },
    { aspect: "Delivery", sentiment: "negative", mentions: 870 },
    { aspect: "USB-C Port", sentiment: "positive", mentions: 760 },
    { aspect: "Face ID", sentiment: "positive", mentions: 680 },
  ],

  pros: [
    {
      text: "Excellent battery life, lasts all day on heavy use",
      mentions: 3210,
    },
    {
      text: 'Stunning 6.1" Super Retina XDR display with vibrant colors',
      mentions: 2870,
    },
    {
      text: "48MP camera captures sharp, detailed photos in all conditions",
      mentions: 2540,
    },
    {
      text: "Premium build quality with aerospace-grade aluminum frame",
      mentions: 2190,
    },
    {
      text: "A16 Bionic chip delivers blazing-fast, lag-free performance",
      mentions: 1980,
    },
    {
      text: "USB-C finally here — charges fast and syncs quickly",
      mentions: 760,
    },
  ],

  cons: [
    {
      text: "Phone heats noticeably during gaming or prolonged video recording",
      mentions: 1450,
    },
    {
      text: "Premium price point compared to Android competitors",
      mentions: 1320,
    },
    {
      text: "Slow or delayed delivery reported by several buyers",
      mentions: 870,
    },
    { text: "No major design change from iPhone 14", mentions: 640 },
    { text: "Base 128GB storage feels limited for heavy users", mentions: 520 },
  ],

  summary:
    "Most users are highly satisfied with the iPhone 15 128GB, praising its outstanding battery backup, vibrant display, and versatile 48MP camera system. The Dynamic Island and USB-C port are widely welcomed upgrades. However, a notable subset of buyers reports heating issues during intensive tasks like gaming or 4K video recording, and some feel the pricing is steep relative to Android alternatives. Delivery delays were flagged across multiple platforms. Overall, it is a compelling choice for daily use, photography enthusiasts, and those upgrading from older iPhones — though heavy gamers and users seeking significant design novelty may want to reconsider.",

  aiScore: {
    sentimentScore: 0.72,
    averageUserRating: 0.86,
    reviewVolumeScore: 0.92,
    verifiedReviewScore: 0.81,
    recencyScore: 0.88,
    priceValueScore: 0.62,
    finalScore: 8.4,
  },

  recommendation: "Worth Buying",

  priceListings: [
    {
      platform: "Flipkart",
      logo: "FK",
      priceINR: 53499,
      rating: 4.3,
      availability: "In Stock",
      link: "https://flipkart.com",
      isBestDeal: true,
      deliveryInfo: "Free delivery by Tomorrow",
    },
    {
      platform: "Amazon",
      logo: "AMZ",
      priceINR: 54999,
      rating: 4.4,
      availability: "In Stock",
      link: "https://amazon.in",
      isBestDeal: false,
      deliveryInfo: "Prime delivery in 1 day",
    },
    {
      platform: "Croma",
      logo: "CRM",
      priceINR: 55990,
      rating: 4.2,
      availability: "In Stock",
      link: "https://croma.com",
      isBestDeal: false,
      deliveryInfo: "Standard delivery in 3–5 days",
    },
    {
      platform: "Reliance Digital",
      logo: "RD",
      priceINR: 56490,
      rating: 4.1,
      availability: "Limited Stock",
      link: "https://reliancedigital.in",
      isBestDeal: false,
      deliveryInfo: "Standard delivery in 3–5 days",
    },
  ],

  platformRatings: [
    {
      platform: "Amazon",
      rating: 4.4,
      reviewCount: 5820,
      verifiedPercentage: 84,
    },
    {
      platform: "Flipkart",
      rating: 4.3,
      reviewCount: 4630,
      verifiedPercentage: 79,
    },
    {
      platform: "Croma",
      rating: 4.2,
      reviewCount: 1490,
      verifiedPercentage: 91,
    },
    {
      platform: "Reliance Digital",
      rating: 4.1,
      reviewCount: 907,
      verifiedPercentage: 88,
    },
  ],

  authenticityScore: 91.8,
  authenticityLabel: "Highly Authentic",
  fakeReviewPercentage: 4.2,
  verifiedReviewPercentage: 83,

  sentimentTrend: [
    { month: "Nov", positive: 68, negative: 22, neutral: 10 },
    { month: "Dec", positive: 70, negative: 20, neutral: 10 },
    { month: "Jan", positive: 71, negative: 19, neutral: 10 },
    { month: "Feb", positive: 73, negative: 17, neutral: 10 },
    { month: "Mar", positive: 74, negative: 16, neutral: 10 },
    { month: "Apr", positive: 72, negative: 18, neutral: 10 },
  ],
};
