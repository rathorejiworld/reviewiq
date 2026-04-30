import { Badge } from "@/components/ui/badge";
import type { ReviewAnalysisResult } from "@/types/review";
import { Clock, FileText, Sparkles } from "lucide-react";

interface Props {
  data: ReviewAnalysisResult;
}

export default function ReviewSummaryCard({ data }: Props) {
  const wordCount = data.summary.split(/\s+/).length;

  return (
    <div className="card-elevated p-6" data-ocid="summary.card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
          AI Review Summary
        </h3>
        <div className="flex items-center gap-2">
          <Badge
            variant="secondary"
            className="text-[10px] bg-accent/10 text-accent border-accent/20"
          >
            DistilBERT + TextRank
          </Badge>
        </div>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">
        {data.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-4 pt-3 border-t border-border text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <FileText className="h-3 w-3" />
          {wordCount} words
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-3 w-3" />
          Processed in ~2.3s
        </span>
        <span className="flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-accent" />
          Based on {data.product.totalReviews.toLocaleString()} reviews
        </span>
      </div>
    </div>
  );
}
