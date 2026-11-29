import { Link } from "@tanstack/react-router";
import { Globe2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import Logo from "@/components/site/Logo";

const COLUMNS = [
  {
    title: "Organization",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Board of Directors", to: "/board" },
      { label: "Mission & Vision", to: "/mission-vision" },
      { label: "Our Impact", to: "/impact" },
      { label: "Financial Transparency", to: "/financial-transparency" },
      { label: "Accessibility", to: "/accessibility" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Education & Child Development", to: "/programs" },
      { label: "Healthcare & Medical Support", to: "/programs" },
      { label: "Clean Water & Sanitation", to: "/programs" },
      { label: "Emergency & Disaster Relief", to: "/programs" },
      { label: "All Programs", to: "/programs" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Donate", to: "/donate" },
      { label: "Appeals", to: "/appeals" },
      { label: "Become a Volunteer", to: "/volunteer" },
      { label: "Become a Partner", to: "/partner" },
      { label: "News & Stories", to: "/news" },
      { label: "Gallery", to: "/gallery" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", to: "/contact" },
      { label: "FAQ", to: "/faq" },
      { label: "Donation Policy", to: "/donation-policy" },
      { label: "Refund Policy", to: "/refund-policy" },
      { label: "Safeguarding Policy", to: "/safeguarding" },
    ],
  },
];

const SOCIALS = [
  { key: "social_facebook", label: "Facebook" },
  { key: "social_instagram", label: "Instagram" },
  { key: "social_linkedin", label: "LinkedIn" },
  { key: "social_youtube", label: "YouTube" },
];

export default function SiteFooter({ settings = {} }) {
  const email = settings.email || "support@gphf.pk";
  const phone = settings.phone || "+92 320 7571296";
  const address =
    settings.address ||
    "Village Sobdar Jatoi, Taluka Nasirabad, District Kamber Shahdadkot, Sindh, Pakistan";
  const website = settings.website_url || "gphf.pk";
  const socials = SOCIALS.filter((item) => settings[item.key]);

  return (
    <footer className="border-t border-border bg-white">
      <div className="shell py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.6fr]">
          <div>
            <Logo className="h-16" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
              Together for Peace. Together for Humanity. A Pakistan-registered foundation serving
              communities in Pakistan and worldwide.
            </p>

            <div className="mt-7 rounded-sm border border-border bg-mist p-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">
                Our Contacts
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] text-muted-foreground">
                <li className="flex gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="leading-relaxed">{address}</span>
                </li>
                <li className="flex gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <a
                    className="transition-colors hover:text-primary"
                    href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                  >
                    {phone}
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <a className="transition-colors hover:text-primary" href={`mailto:${email}`}>
                    {email}
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <a
                    className="transition-colors hover:text-primary"
                    href={website.startsWith("http") ? website : `https://${website}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {website}
                  </a>
                </li>
              </ul>
            </div>

            <p className="mt-4 flex items-center gap-2 text-[12px] text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Registered in Pakistan
            </p>

            {socials.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {socials.map((social) => (
                  <a
                    key={social.key}
                    href={settings[social.key]}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-[14px] text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 text-[12px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Global Peace &amp; Humanity Foundation. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-primary">
              Terms &amp; Conditions
            </Link>
            <Link to="/login" className="transition-colors hover:text-primary">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}