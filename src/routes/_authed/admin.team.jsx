import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus } from "lucide-react";
import { AdminHeader, DataTable, Panel, adminButton } from "@/components/admin/adminUi";
import RecordDialog from "@/components/admin/RecordDialog";
import DeleteButton from "@/components/admin/DeleteButton";
import useCollection from "@/hooks/useCollection";

export const Route = createFileRoute("/_authed/admin/team")({
  component: AdminTeamPage,
});

export default function AdminTeamPage() {
  const { items, loading, refresh } = useCollection("BoardMember", {}, { sort: "display_order", limit: 100 });
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fields = [
    { name: "name", label: "Full name", type: "text" },
    { name: "role", label: "Role / position", type: "text" },
    { name: "bio", label: "Short biography", type: "textarea" },
    {
      name: "photo_url",
      label: "Photo",
      type: "image",
      hint: "Upload a portrait photo. Leave empty to show the grey silhouette placeholder.",
    },
    {
      name: "placeholder_gender",
      label: "Placeholder silhouette",
      type: "select",
      default: "male",
      options: [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
      ],
      hint: "Shown on the card only until a photo is uploaded.",
    },
    { name: "social_facebook", label: "Facebook URL", type: "text", hint: "Shown on the card only once a URL is entered." },
    { name: "social_tiktok", label: "TikTok URL", type: "text" },
    { name: "social_youtube", label: "YouTube URL", type: "text" },
    { name: "social_instagram", label: "Instagram URL", type: "text" },
    { name: "display_order", label: "Display order", type: "number", default: 10 },
    { name: "is_published", label: "Published on the website", type: "checkbox", default: true },
  ];

  const columns = [
    {
      key: "name",
      header: "Board member",
      render: (row) => (
        <div className="min-w-[180px]">
          <p className="font-medium text-foreground">{row.name}</p>
          <p className="text-[11px] text-muted-foreground">{row.role}</p>
        </div>
      ),
    },
    {
      key: "bio",
      header: "Biography",
      render: (row) => (
        <span className="text-[12px] text-muted-foreground">
          {row.bio ? "Added" : "Placeholder"}
        </span>
      ),
    },
    { key: "order", header: "Order", render: (row) => <span className="text-[12px]">{row.display_order ?? "—"}</span> },
    {
      key: "published",
      header: "Live",
      render: (row) => (
        <span className={`text-[11px] font-semibold uppercase tracking-[0.1em] ${row.is_published ? "text-primary" : "text-muted-foreground"}`}>
          {row.is_published ? "Published" : "Draft"}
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
            aria-label={`Edit ${row.name}`}
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <DeleteButton entity="BoardMember" id={row.id} label={row.name} onDeleted={refresh} />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Board & Team"
        description="The board members and team shown on the Board of Directors page and the About page."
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
          New board member
        </button>
      </AdminHeader>

      <Panel>
        <DataTable columns={columns} rows={items} loading={loading} empty="No board members yet." />
      </Panel>

      <RecordDialog
        open={open}
        onOpenChange={setOpen}
        entity="BoardMember"
        title="Board member"
        fields={fields}
        record={editing}
        onSaved={refresh}
      />
    </div>
  );
}