import type { ReviewAnalysisResult } from "@/types/review";
import { Award } from "lucide-react";
import { motion } from "motion/react";
import { RadialBar, RadialBarChart, ResponsiveContainer } from "recharts";

interface Props {
  data: ReviewAnalysisResult;
}

const SCORE_COLOR = "var(--accent)";

const COMPONENTS = [
  { key: "sentimentScore" as const, label: "Sentiment Score", weight: 0.35 },
  { key: "averageUserRating" as const, label: "Avg User Rating", weight: 0.25 },
  { key: "reviewVolumeScore" as const, label: "Review Volume", weight: 0.15 },
  {
    key: "verifiedReviewScore" as const,
    label: "Verified Reviews",
    weight: 0.1,
  },
  { key: "recencyScore" as const, label: "Recency Score", weight: 0.1 },
  { key: "priceValueScore" as const, label: "Price / Value", weight: 0.05 },
];

export default function AIRatingCard({ data }: Props) {
  const { aiScore, recommendation } = data;
  const radialData = [
    { value: (aiScore.finalScore / 10) * 100, fill: SCORE_COLOR },
  ];

  const recClass =
    recommendation === "Worth Buying" || recommendation === "Highly Recommended"
      ? "badge-success"
      : "badge-warning";

  return (
    <div className="card-elevated p-6" id="rating" data-ocid="ai_score.card">
      <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
        <Award className="h-4 w-4 text-accent" aria-hidden="true" />
        AI Score Breakdown
      </h3>

      <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
        {/* Gauge */}
        <div className="relative flex-shrink-0">
          <ResponsiveContainer width={160} height={160}>
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={75}
              barSize={14}
              data={radialData}
              startAngle={90}
              endAngle={-270}
            >
              <RadialBar
                dataKey="value"
                background={{ fill: "var(--muted)" }}
                cornerRadius={8}
              />
            </RadialBarChart>
          </ResponsiveContainer>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          >
            <span className="text-4xl font-display font-bold text-accent leading-none">
              {aiScore.finalScore}
            </span>
            <span className="text-xs text-muted-foreground mt-0.5">/ 10</span>
          </motion.div>
        </div>

        {/* Components */}
        <div className="flex-1 space-y-2.5 min-w-0 w-full">
          <div className="mb-3">
            <span
              className={recClass}
              data-ocid="ai_score.recommendation_badge"
            >
              {recommendation}
            </span>
          </div>
          {COMPONENTS.map(({ key, label, weight }) => {
            const value = aiScore[key];
            return (
              <div key={label} data-ocid={`ai_score.${key}`}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">
                    {label}{" "}
                    <span className="text-foreground/40">
                      ({(weight * 100).toFixed(0)}%)
                    </span>
                  </span>
                  <span className="text-foreground font-semibold">
                    {(value * 10).toFixed(1)}/10
                  </span>
                </div>
                <div className="h-1.5 bg-muted/60 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${value * 100}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.7,
                      delay: COMPONENTS.findIndex((c) => c.key === key) * 0.08,
                    }}
                    className="h-full rounded-full"
                    style={{ background: SCORE_COLOR }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
