import type { ReviewAnalysisResult } from "@/types/review";
import { ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { RadialBar, RadialBarChart, ResponsiveContainer } from "recharts";

interface Props {
  data: ReviewAnalysisResult;
}

interface MetricRow {
  label: string;
  value: number;
  description: string;
  color: string;
  bgColor: string;
}

export default function AuthenticityScore({ data }: Props) {
  const score = data.authenticityScore;
  const radialData = [{ value: score, fill: "var(--success)" }];

  const spamFiltered = 100 - data.fakeReviewPercentage;

  const metrics: MetricRow[] = [
    {
      label: "Verified Reviews",
      value: data.verifiedReviewPercentage,
      description: "Reviews with confirmed purchase",
      color: "bg-success",
      bgColor: "text-success",
    },
    {
      label: "Fake / Spam Detected",
      value: data.fakeReviewPercentage,
      description: "Filtered out by ML model",
      color: "bg-destructive",
      bgColor: "text-destructive",
    },
    {
      label: "Spam Filter Pass Rate",
      value: spamFiltered,
      description: "Reviews passing quality checks",
      color: "bg-accent",
      bgColor: "text-accent",
    },
  ];

  return (
    <div
      className="chart-container"
      id="authenticity"
      data-ocid="authenticity.card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
          Review Authenticity
        </h3>
        <span className="badge-success" data-ocid="authenticity.label">
          {data.authenticityLabel}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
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
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-display font-bold text-foreground">
              {score.toFixed(1)}
            </span>
            <span className="text-[10px] text-muted-foreground">/ 100</span>
          </div>
        </div>

        {/* Metrics */}
        <div className="flex-1 space-y-3 min-w-0 w-full">
          {metrics.map(({ label, value, description, color, bgColor }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              data-ocid={`authenticity.metric.${i + 1}`}
            >
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">{label}</span>
                <span className={`font-semibold ${bgColor}`}>{value}%</span>
              </div>
              <div className="h-1.5 bg-muted/60 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.1 }}
                  className={`h-full rounded-full ${color}`}
                />
              </div>
              <span className="text-[10px] text-muted-foreground/60 mt-0.5 block">
                {description}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
