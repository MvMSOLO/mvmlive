import { CheckCircle2, CircleHelp, RefreshCw, XCircle, MinusCircle } from "lucide-react";
import type { CriterionOutcome, OverallOutcome } from "@/lib/eligibility";
import { cn } from "@/lib/utils";

const STYLE: Record<OverallOutcome | CriterionOutcome, string> = {
  eligible: "bg-ok/12 text-ok border-ok/30",
  met: "bg-ok/12 text-ok border-ok/30",
  notEligible: "bg-bad/10 text-bad border-bad/30",
  notMet: "bg-bad/10 text-bad border-bad/30",
  needsReview: "bg-review/15 text-review-foreground border-review/40",
  recheck: "bg-recheck/12 text-recheck border-recheck/30",
  notEvaluated: "bg-muted text-muted-foreground border-border",
};
const ICON = {
  eligible: CheckCircle2,
  met: CheckCircle2,
  notEligible: XCircle,
  notMet: XCircle,
  needsReview: CircleHelp,
  recheck: RefreshCw,
  notEvaluated: MinusCircle,
} as const;

export function OutcomeBadge({
  outcome,
  label,
  className,
}: {
  outcome: OverallOutcome | CriterionOutcome;
  label: string;
  className?: string;
}) {
  const Icon = ICON[outcome];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        STYLE[outcome],
        className,
      )}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      {label}
    </span>
  );
}
