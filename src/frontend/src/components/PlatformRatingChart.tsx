import type { ReviewAnalysisResult } from "@/types/review";
import { Star } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface Props {
  data: ReviewAnalysisResult;
}

const BAR_COLORS = [
  "oklch(0.65 0.25 280)",
  "oklch(0.55 0.18 150)",
  "oklch(0.60 0.21 65)",
  "oklch(0.65 0.19 22)",
];

const TOOLTIP_STYLE = {
  background: "oklch(0.18 0 0)",
  border: "1px solid oklch(0.28 0 0)",
  borderRadius: "8px",
  fontSize: "12px",
};

export default function PlatformRatingChart({ data }: Props) {
  return (
    <div
      className="chart-container"
      id="ratings"
      data-ocid="platform_ratings.card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
          <Star className="h-4 w-4 text-accent" aria-hidden="true" />
          Platform Ratings
        </h3>
        <span className="text-xs text-muted-foreground">out of 5.0</span>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart
          data={data.platformRatings}
          margin={{ top: 16, right: 8, bottom: 4, left: -20 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="oklch(0.25 0 0)"
            vertical={false}
          />
          <XAxis
            dataKey="platform"
            tick={{ fontSize: 11, fill: "oklch(0.55 0 0)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[3.5, 5]}
            tick={{ fontSize: 10, fill: "oklch(0.55 0 0)" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={TOOLTIP_STYLE}
            formatter={(v: number) => [`${v} / 5.0 ★`, "Rating"]}
          />
          <Bar dataKey="rating" radius={[6, 6, 0, 0]} maxBarSize={48}>
            {data.platformRatings.map((p, i) => (
              <Cell key={p.platform} fill={BAR_COLORS[i % BAR_COLORS.length]} />
            ))}
            <LabelList
              dataKey="rating"
              position="top"
              style={{ fontSize: 11, fill: "oklch(0.75 0 0)", fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Review count grid */}
      <div className="mt-4 pt-3 border-t border-border/50 grid grid-cols-2 gap-2">
        {data.platformRatings.map((p, i) => (
          <div
            key={p.platform}
            className="flex items-center justify-between bg-muted/30 rounded-lg px-3 py-2"
            data-ocid={`platform_ratings.${p.platform.toLowerCase().replace(/\s+/g, "_")}`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="h-2 w-2 rounded-full flex-shrink-0"
                style={{ background: BAR_COLORS[i % BAR_COLORS.length] }}
                aria-hidden="true"
              />
              <span className="text-xs text-muted-foreground truncate">
                {p.platform}
              </span>
            </div>
            <div className="flex flex-col items-end ml-2">
              <span className="text-xs font-semibold text-foreground">
                {p.reviewCount.toLocaleString()}
              </span>
              <span className="text-[9px] text-muted-foreground">reviews</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
