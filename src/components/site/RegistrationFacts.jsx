// Registration facts appear only once the administrator has entered them;
// nothing is ever shown as a placeholder to visitors.
export default function RegistrationFacts({ settings = {} }) {
  const rows = [
    ["Registration number", settings.registration_number],
    ["Registered under", settings.registration_act],
    ["Founded", settings.founding_year],
  ].filter(([, value]) => value);

  if (rows.length === 0) return null;

  return (
    <dl className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-3">
      {rows.map(([label, value]) => (
        <div key={label} className="bg-white p-5">
          <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {label}
          </dt>
          <dd className="mt-2 text-[14px] leading-snug text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}