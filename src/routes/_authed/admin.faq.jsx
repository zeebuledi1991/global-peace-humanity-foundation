import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus } from "lucide-react";
import { AdminHeader, DataTable, Panel, adminButton } from "@/components/admin/adminUi";
import RecordDialog from "@/components/admin/RecordDialog";
import DeleteButton from "@/components/admin/DeleteButton";
import useCollection from "@/hooks/useCollection";

export const Route = createFileRoute("/_authed/admin/faq")({
  component: AdminFaqPage,
});

export default function AdminFaqPage() {
  const { items, loading, refresh } = useCollection("FaqEntry", {}, { sort: "display_order", limit: 200 });
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fields = [
    { name: "question", label: "Question", type: "text" },
    { name: "answer", label: "Answer", type: "textarea" },
    {
      name: "category",
      label: "Section heading",
      type: "text",
      hint: "Questions with the same heading are grouped together.",
      default: "Donations",
    },
    { name: "display_order", label: "Display order", type: "number", default: 10 },
    { name: "is_published", label: "Published on the website", type: "checkbox", default: true },
  ];

  const columns = [
    {
      key: "question",
      header: "Question",
      render: (row) => (
        <div className="min-w-[240px]">
          <p className="font-medium text-foreground">{row.question}</p>
          <p className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">{row.answer}</p>
        </div>
      ),
    },
    { key: "category", header: "Section", render: (row) => <span className="text-[12px]">{row.category || "General"}</span> },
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
            aria-label={`Edit ${row.question}`}
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <DeleteButton entity="FaqEntry" id={row.id} label={row.question} onDeleted={refresh} />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <AdminHeader
        title="FAQ"
        description="The questions and answers shown on the public FAQ page. Questions with the same section heading are grouped together."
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
          New question
        </button>
      </AdminHeader>

      <Panel>
        <DataTable columns={columns} rows={items} loading={loading} empty="No questions yet." />
      </Panel>

      <RecordDialog
        open={open}
        onOpenChange={setOpen}
        entity="FaqEntry"
        title="FAQ entry"
        fields={fields}
        record={editing}
        onSaved={refresh}
      />
    </div>
  );
}