import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { base44 } from "@/api/base44Client";
import {
  AdminHeader,
  Panel,
  adminButton,
  adminInput,
  adminLabel,
  adminTextarea,
} from "@/components/admin/adminUi";

export const Route = createFileRoute("/_authed/admin/settings")({
  component: AdminSettingsPage,
});

const FIELDS = [
  { name: "organization_name", label: "Organization name", type: "text" },
  { name: "tagline", label: "Tagline", type: "text" },
  { name: "intro", label: "Introduction", type: "textarea" },
  { name: "mission", label: "Mission statement", type: "textarea" },
  { name: "vision", label: "Vision statement", type: "textarea" },
  { name: "email", label: "Public email", type: "text" },
  { name: "phone", label: "Phone number", type: "text" },
  { name: "address", label: "Office address", type: "text" },
  { name: "website_url", label: "Website address", type: "text" },
  { name: "office_hours", label: "Office hours", type: "text" },
  { name: "map_query", label: "Map location query", type: "text" },
  {
    name: "show_board",
    label: "Show Board of Directors",
    type: "checkbox",
    hint: "When off, the Board page, its menu link and the homepage directors section are hidden.",
  },
  { name: "bank_details", label: "Bank transfer instructions", type: "textarea" },
  { name: "registration_note", label: "Registration note", type: "textarea" },
  { name: "registration_number", label: "Registration number", type: "text" },
  { name: "registration_act", label: "Registered under act", type: "text" },
  { name: "founding_year", label: "Founding year", type: "text" },
  { name: "safeguarding_officer", label: "Safeguarding officer name", type: "text" },
  { name: "safeguarding_policy_version", label: "Safeguarding policy version", type: "text" },
  { name: "safeguarding_policy_date", label: "Safeguarding policy date", type: "text" },
  { name: "stats_families", label: "Verified figure: families reached", type: "text" },
  { name: "stats_districts", label: "Verified figure: districts covered", type: "text" },
  { name: "stats_projects_completed", label: "Verified figure: projects completed", type: "text" },
  { name: "social_facebook", label: "Facebook URL", type: "text" },
  { name: "social_tiktok", label: "TikTok URL", type: "text" },
  { name: "social_instagram", label: "Instagram URL", type: "text" },
  { name: "social_linkedin", label: "LinkedIn URL", type: "text" },
  { name: "social_youtube", label: "YouTube URL", type: "text" },
];

// The maintenance page's wording — shown exactly as typed, with a simple
// default used until the admin writes their own.
const MAINTENANCE_FIELDS = [
  { name: "maintenance_heading", label: "Maintenance page heading", placeholder: "We'll Be Back Soon" },
  {
    name: "maintenance_message",
    label: "Maintenance page message",
    placeholder: "We're improving our website to serve you better. Please check back soon.",
  },
];

export default function AdminSettingsPage() {
  const [recordId, setRecordId] = useState(null);
  const [values, setValues] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await base44.entities.SiteSettings.list({ limit: 1 });
        const existing = (Array.isArray(res) ? res : res?.items ?? [])[0];
        if (existing) {
          setRecordId(existing.id);
          setValues(existing);
        }
      } catch (error) {
        toast.error(error?.message || "We could not load the settings.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const update = (field) => (event) => setValues((prev) => ({ ...prev, [field]: event.target.value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = {
        maintenance_mode: Boolean(values.maintenance_mode),
        maintenance_return_at: values.maintenance_return_at || "",
      };
      [...FIELDS, ...MAINTENANCE_FIELDS].forEach((field) => {
        payload[field.name] =
          field.type === "checkbox" ? Boolean(values[field.name]) : values[field.name] || "";
      });
      if (recordId) {
        await base44.entities.SiteSettings.update(recordId, payload);
      } else {
        const created = await base44.entities.SiteSettings.create(payload);
        setRecordId(created.id);
      }
      toast.success("Organization details saved.");
    } catch (error) {
      toast.error(error?.message || "We could not save these settings.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        Loading settings
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <AdminHeader
        title="Site settings"
        description="Organization details shown across the website, including contact information and bank transfer instructions."
      >
        <button type="submit" disabled={saving} className={adminButton}>
          {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Save className="h-3.5 w-3.5" aria-hidden="true" />}
          Save changes
        </button>
      </AdminHeader>

      <Panel className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold text-foreground">Maintenance mode</p>
            <p className="mt-1 max-w-2xl text-[12px] leading-relaxed text-muted-foreground">
              When on, every public page shows your maintenance page and answers with a 503 status.
              The dashboard and the admin login stay available to you.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={Boolean(values.maintenance_mode)}
            aria-label="Maintenance mode"
            onClick={() =>
              setValues((prev) => ({ ...prev, maintenance_mode: !prev.maintenance_mode }))
            }
            className={`inline-flex h-9 min-w-[92px] items-center justify-center rounded-sm px-4 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
              values.maintenance_mode
                ? "bg-destructive text-white hover:bg-destructive/90"
                : "border border-border text-foreground hover:border-primary hover:text-primary"
            }`}
          >
            {values.maintenance_mode ? "On" : "Off"}
          </button>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {MAINTENANCE_FIELDS.map((field) => (
            <div
              key={field.name}
              className={field.name === "maintenance_message" ? "sm:col-span-2" : ""}
            >
              <label className={adminLabel} htmlFor={`settings-${field.name}`}>
                {field.label}
              </label>
              {field.name === "maintenance_message" ? (
                <textarea
                  id={`settings-${field.name}`}
                  value={values[field.name] || ""}
                  onChange={update(field.name)}
                  placeholder={field.placeholder}
                  className={adminTextarea}
                  rows={3}
                />
              ) : (
                <input
                  id={`settings-${field.name}`}
                  value={values[field.name] || ""}
                  onChange={update(field.name)}
                  placeholder={field.placeholder}
                  className={adminInput}
                />
              )}
            </div>
          ))}
          <div>
            <label className={adminLabel} htmlFor="settings-maintenance_return_at">
              Expected return (optional)
            </label>
            <input
              id="settings-maintenance_return_at"
              type="datetime-local"
              value={values.maintenance_return_at || ""}
              onChange={update("maintenance_return_at")}
              className={adminInput}
            />
          </div>
        </div>
        <p className="mt-4 text-[12px] leading-relaxed text-muted-foreground">
          Leave the heading and message blank to show the default wording. The contact email on the
          page comes from your public email above.
        </p>
      </Panel>

      <Panel className="p-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {FIELDS.map((field) =>
            field.type === "checkbox" ? (
              <label
                key={field.name}
                className="flex cursor-pointer items-start gap-3 rounded-sm border border-border px-3 py-2.5"
              >
                <input
                  id={`settings-${field.name}`}
                  type="checkbox"
                  checked={Boolean(values[field.name])}
                  onChange={(event) =>
                    setValues((prev) => ({ ...prev, [field.name]: event.target.checked }))
                  }
                  className="mt-0.5 h-4 w-4 accent-[#174D38]"
                />
                <span>
                  <span className="block text-[13px] font-medium text-foreground">{field.label}</span>
                  {field.hint && (
                    <span className="mt-0.5 block text-[11px] leading-relaxed text-muted-foreground">
                      {field.hint}
                    </span>
                  )}
                </span>
              </label>
            ) : (
              <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                <label className={adminLabel} htmlFor={`settings-${field.name}`}>
                  {field.label}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    id={`settings-${field.name}`}
                    value={values[field.name] || ""}
                    onChange={update(field.name)}
                    className={adminTextarea}
                    rows={3}
                  />
                ) : (
                  <input
                    id={`settings-${field.name}`}
                    value={values[field.name] || ""}
                    onChange={update(field.name)}
                    className={adminInput}
                  />
                )}
              </div>
            )
          )}
        </div>
        <p className="mt-5 text-[12px] leading-relaxed text-muted-foreground">
          Leave a field blank to keep the placeholder wording on the public site. Never publish
          registration numbers or financial figures before they are verified.
        </p>
      </Panel>
    </form>
  );
}