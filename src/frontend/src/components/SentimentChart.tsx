import type { ReviewAnalysisResult } from "@/types/review";
import { Minus, ThumbsDown, ThumbsUp, TrendingUp } from "lucide-react";
import {
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = {
  positive: "var(--success)",
  negative: "var(--destructive)",
  neutral: "var(--muted-foreground)",
};

const TOOLTIP_STYLE = {
  background: "var(--card)",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  fontSize: "12px",
};

interface Props {
  data: ReviewAnalysisResult;
}

export default function SentimentChart({ data }: Props) {
  const { sentiment, sentimentTrend } = data;

  const pieData = [
    { name: "Positive", value: sentiment.positive },
    { name: "Negative", value: sentiment.negative },
    { name: "Neutral", value: sentiment.neutral },
  ];

  const bars = [
    {
      label: "Positive",
      value: sentiment.positive,
      color: COLORS.positive,
      icon: ThumbsUp,
    },
    {
      label: "Negative",
      value: sentiment.negative,
      color: COLORS.negative,
      icon: ThumbsDown,
    },
    {
      label: "Neutral",
      value: sentiment.neutral,
      color: COLORS.neutral,
      icon: Minus,
    },
  ];

  return (
    <div className="chart-container" id="sentiment" data-ocid="sentiment.card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-accent" aria-hidden="true" />
          Sentiment Analysis
        </h3>
        <span className="text-xs text-muted-foreground">
          {data.product.totalReviews.toLocaleString()} reviews
        </span>
      </div>

      {/* Donut + bars */}
      <div className="flex flex-col sm:flex-row gap-6 items-center">
        <div className="flex-shrink-0">
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
                strokeWidth={0}
                paddingAngle={2}
              >
                {pieData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={
                      COLORS[entry.name.toLowerCase() as keyof typeof COLORS]
                    }
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(v: number) => [`${v}%`, ""]}
                contentStyle={TOOLTIP_STYLE}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-col gap-3 flex-1 min-w-0">
          {bars.map(({ label, value, color, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-3"
              data-ocid={`sentiment.${label.toLowerCase()}_bar`}
            >
              <Icon
                className="h-3.5 w-3.5 flex-shrink-0"
                style={{ color }}
                aria-hidden="true"
              />
              <span className="text-sm text-muted-foreground w-16">
                {label}
              </span>
              <div className="flex-1 h-2 bg-muted/60 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-smooth"
                  style={{ width: `${value}%`, background: color }}
                />
              </div>
              <span className="text-sm font-semibold text-foreground w-9 text-right">
                {value}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Trend */}
      <div className="mt-5 pt-4 border-t border-border/50">
        <p className="text-xs text-muted-foreground mb-3 font-medium">
          6-Month Sentiment Trend
        </p>
        <ResponsiveContainer width="100%" height={110}>
          <LineChart
            data={sentimentTrend}
            margin={{ top: 2, right: 4, bottom: 0, left: -24 }}
          >
            <XAxis
              dataKey="month"
              tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide domain={[0, 100]} />
            <Tooltip
              contentStyle={TOOLTIP_STYLE}
              formatter={(v: number) => [`${v}%`, ""]}
            />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 10, paddingTop: 4 }}
            />
            <Line
              type="monotone"
              dataKey="positive"
              stroke={COLORS.positive}
              strokeWidth={2}
              dot={false}
              name="Positive"
            />
            <Line
              type="monotone"
              dataKey="negative"
              stroke={COLORS.negative}
              strokeWidth={2}
              dot={false}
              name="Negative"
            />
            <Line
              type="monotone"
              dataKey="neutral"
              stroke={COLORS.neutral}
              strokeWidth={1.5}
              dot={false}
              name="Neutral"
              strokeDasharray="4 2"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
