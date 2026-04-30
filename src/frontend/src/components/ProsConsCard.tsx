import type { ReviewAnalysisResult } from "@/types/review";
import { CheckCircle2, XCircle } from "lucide-react";
import { motion } from "motion/react";

interface Props {
  data: ReviewAnalysisResult;
}

export default function ProsConsCard({ data }: Props) {
  return (
    <div className="card-elevated p-6" data-ocid="pros_cons.card">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded bg-success/15 text-success text-xs font-bold">
            +
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded bg-destructive/15 text-destructive text-xs font-bold">
            −
          </span>
          Key Highlights
        </h3>
        <span className="text-xs text-muted-foreground">
          From {data.product.totalReviews.toLocaleString()} reviews
        </span>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Pros */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-success mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Pros
          </p>
          <ul className="space-y-3" data-ocid="pros.list">
            {data.pros.map((pro, i) => (
              <motion.li
                key={pro.text}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-start gap-2.5"
                data-ocid={`pros.item.${i + 1}`}
              >
                <CheckCircle2
                  className="h-4 w-4 text-success flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="text-sm text-muted-foreground leading-snug block">
                    {pro.text}
                  </span>
                  <span className="text-[10px] text-muted-foreground/60 mt-0.5 block">
                    {pro.mentions.toLocaleString()} mentions
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Cons */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-destructive mb-3 flex items-center gap-2">
            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Cons
          </p>
          <ul className="space-y-3" data-ocid="cons.list">
            {data.cons.map((con, i) => (
              <motion.li
                key={con.text}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-start gap-2.5"
                data-ocid={`cons.item.${i + 1}`}
              >
                <XCircle
                  className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="text-sm text-muted-foreground leading-snug block">
                    {con.text}
                  </span>
                  <span className="text-[10px] text-muted-foreground/60 mt-0.5 block">
                    {con.mentions.toLocaleString()} mentions
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
