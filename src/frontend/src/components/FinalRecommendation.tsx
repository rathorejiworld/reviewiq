import type { ReviewAnalysisResult } from "@/types/review";
import {
  AlertTriangle,
  ThumbsUp,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

interface Props {
  data: ReviewAnalysisResult;
}

const VERDICT_CONFIG = {
  "Highly Recommended": {
    color: "text-success",
    bg: "bg-success/10 border-success/30",
    icon: Trophy,
    confidence: 96,
  },
  "Worth Buying": {
    color: "text-success",
    bg: "bg-success/10 border-success/30",
    icon: ThumbsUp,
    confidence: 87,
  },
  "Consider Alternatives": {
    color: "text-warning",
    bg: "bg-warning/10 border-warning/30",
    icon: AlertTriangle,
    confidence: 65,
  },
  "Not Recommended": {
    color: "text-destructive",
    bg: "bg-destructive/10 border-destructive/30",
    icon: AlertTriangle,
    confidence: 40,
  },
};

const PROFILE_ICONS = [TrendingUp, Users, Zap];

export default function FinalRecommendation({ data }: Props) {
  const config =
    VERDICT_CONFIG[data.recommendation] ?? VERDICT_CONFIG["Worth Buying"];
  const VerdictIcon = config.icon;

  // Derive key reasons from data: top pros + authenticity + sentiment score
  const topPros = data.pros.slice(0, 3).map((p) => p.text);
  const sentimentPct = data.sentiment.positive;
  const authScore = data.authenticityScore;

  const keyReasons = [
    `${sentimentPct}% of users report positive overall satisfaction`,
    ...topPros,
    `${authScore.toFixed(1)}% review authenticity score — data is trustworthy`,
  ].slice(0, 5);

  // Derive ideal buyer profiles from top positive aspects
  const positiveAspects = data.aspectSentiments
    .filter((a) => a.sentiment === "positive")
    .sort((a, b) => b.mentions - a.mentions)
    .slice(0, 3);

  const idealProfiles = positiveAspects.map((a, i) => ({
    icon: PROFILE_ICONS[i] ?? TrendingUp,
    label: `Users valuing ${a.aspect} (${a.mentions} mentions)`,
  }));

  // Derive "not ideal for" from top cons
  const notIdealFor = data.cons
    .slice(0, 2)
    .map((c) => c.text)
    .join("; ");

  const dotClass =
    config.color === "text-success"
      ? "bg-success"
      : config.color === "text-warning"
        ? "bg-warning"
        : "bg-destructive";

  return (
    <div
      className={`card-elevated border-2 ${config.bg} p-6`}
      id="recommendation"
      data-ocid="recommendation.card"
    >
      <div className="flex items-center gap-3 mb-5">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${config.bg} border`}
        >
          <VerdictIcon
            className={`h-5 w-5 ${config.color}`}
            aria-hidden="true"
          />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
            Final Verdict
          </p>
          <h3 className={`font-display text-xl font-bold ${config.color}`}>
            {data.recommendation}
          </h3>
        </div>
        <div className="ml-auto flex flex-col items-end gap-1">
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
            AI Confidence
          </span>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-24 bg-muted/60 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${config.confidence}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-full rounded-full bg-success"
              />
            </div>
            <span className="text-sm font-bold text-foreground">
              {config.confidence}%
            </span>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Key reasons */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Key Reasons
          </p>
          <ul className="space-y-2" data-ocid="recommendation.reasons">
            {keyReasons.map((reason, i) => (
              <motion.li
                key={reason}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-start gap-2 text-sm text-muted-foreground"
                data-ocid={`recommendation.reason.${i + 1}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full mt-1.5 flex-shrink-0 ${dotClass}`}
                  aria-hidden="true"
                />
                {reason}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Ideal buyer */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Ideal Buyer Profile
          </p>
          <ul className="space-y-3" data-ocid="recommendation.buyer_profiles">
            {idealProfiles.map(({ icon: Icon, label }, i) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, x: 8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 text-sm text-muted-foreground"
                data-ocid={`recommendation.profile.${i + 1}`}
              >
                <div
                  className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-muted/50 ${config.color}`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                {label}
              </motion.li>
            ))}
          </ul>

          {notIdealFor && (
            <p className="text-xs text-muted-foreground/60 mt-4 pt-3 border-t border-border/40">
              <span className="font-medium text-muted-foreground">
                May not suit:
              </span>{" "}
              {notIdealFor}.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
