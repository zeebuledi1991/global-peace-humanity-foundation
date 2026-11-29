import { Image } from "@/components/ui/image";

function initials(name) {
  return String(name || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function PersonCard({ person }) {
  return (
    <article className="h-full rounded-sm border border-border bg-white p-7">
      {person.photo_url ? (
        <Image
          src={person.photo_url}
          alt={person.name}
          fittingType="fill"
          className="h-20 w-20 rounded-full object-cover"
        />
      ) : (
        <span
          className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 font-heading text-2xl text-primary"
          aria-hidden="true"
        >
          {initials(person.name)}
        </span>
      )}
      <h3 className="mt-5 text-[19px] leading-snug text-foreground">{person.name}</h3>
      <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
        {person.role}
      </p>
      <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
        {person.bio || "Biography to be added by the administrator."}
      </p>
    </article>
  );
}