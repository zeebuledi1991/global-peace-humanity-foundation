import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus } from "lucide-react";
import { Image } from "@/components/ui/image";
import { AdminHeader, DataTable, Panel, adminButton } from "@/components/admin/adminUi";
import RecordDialog from "@/components/admin/RecordDialog";
import DeleteButton from "@/components/admin/DeleteButton";
import useCollection from "@/hooks/useCollection";

export const Route = createFileRoute("/_authed/admin/hero")({
  component: AdminHeroPage,
});

export default function AdminHeroPage() {
  const { items, loading, refresh } = useCollection("HeroSlide", {}, { sort: "display_order", limit: 40 });
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fields = [
    { name: "image_url", label: "Photo", type: "image", hint: "Portrait photo for the homepage hero slideshow." },
    { name: "alt_text", label: "Image description", type: "text", hint: "Read aloud by screen readers." },
    { name: "caption", label: "Caption (optional)", type: "text" },
    { name: "display_order", label: "Display order", type: "number", default: 10 },
    { name: "is_published", label: "Show in the slideshow", type: "checkbox", default: true },
  ];

  const columns = [
    {
      key: "photo",
      header: "Photo",
      render: (row) => (
        <div className="flex min-w-[220px] items-center gap-3">
          {row.image_url ? (
            <Image src={row.image_url} alt={row.alt_text || "Hero photo"} className="h-14 w-11 shrink-0 rounded-sm" />
          ) : (
            <span className="h-14 w-11 shrink-0 rounded-sm bg-secondary" />
          )}
          <div>
            <p className="font-medium text-foreground">{row.alt_text || row.caption || "Hero photo"}</p>
            <p className="text-[11px] text-muted-foreground">Order {row.display_order ?? "—"}</p>
          </div>
        </div>
      ),
    },
    {
      key: "live",
      header: "Live",
      render: (row) => (
        <span className={`text-[11px] font-semibold uppercase tracking-[0.1em] ${row.is_published ? "text-primary" : "text-muted-foreground"}`}>
          {row.is_published ? "In slideshow" : "Hidden"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setEditing(row);
              setOpen(true);
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            aria-label="Edit photo"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <DeleteButton entity="HeroSlide" id={row.id} label="this photo" onDeleted={refresh} />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Homepage Slideshow"
        description="The photos that rotate in the homepage hero, behind the Give Once card. Use the display order to set the sequence."
      >
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
          className={adminButton}
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Add photo
        </button>
      </AdminHeader>

      <Panel>
        <DataTable columns={columns} rows={items} loading={loading} empty="No slideshow photos yet." />
      </Panel>

      <RecordDialog
        open={open}
        onOpenChange={setOpen}
        entity="HeroSlide"
        title="Slideshow photo"
        fields={fields}
        record={editing}
        onSaved={refresh}
      />
    </div>
  );
}