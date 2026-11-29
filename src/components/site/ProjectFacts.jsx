import { formatCurrency, formatDate } from "@/lib/format";

// Figures are published only once the administrator has entered verified values.
export default function ProjectFacts({ project }) {
  const currency = project.currency || "USD";
  const raised = Number(project.raised_verified) || Number(project.raised_amount) || 0;
  const beneficiaries = Number(project.beneficiaries) || 0;

  const rows = [
    ["Target", Number(project.goal_amount) > 0 ? formatCurrency(project.goal_amount, currency) : ""],
    ["Raised", raised > 0 ? formatCurrency(raised, currency) : ""],
    ["Started", project.start_date ? formatDate(project.start_date) : ""],
    [
      "Timeline",
      project.end_date
        ? `Ends ${formatDate(project.end_date)}`
        : project.start_date
          ? "Ongoing"
          : "",
    ],
    ["People reached", beneficiaries > 0 ? beneficiaries.toLocaleString("en-US") : ""],
  ].filter(([, value]) => value);

  return (
    <div className="mt-5 border-t border-border pt-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        Project figures
      </p>
      {rows.length > 0 ? (
        <dl className="mt-3 space-y-1.5 text-[12px]">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-right font-medium text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          Progress update pending field verification.
        </p>
      )}
    </div>
  );
}