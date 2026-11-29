import { Building2, CreditCard, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

const PENDING_NOTE =
  "Details being finalised — write to support@gphf.pk and our team will complete your gift today.";

const WALLET_LABELS = { jazzcash: "JazzCash", easypaisa: "Easypaisa" };

function accountLine(account) {
  return [
    account.account_title,
    account.account_number ? `A/c ${account.account_number}` : "",
    account.iban ? `IBAN ${account.iban}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

function Option({ selected, disabled, onSelect, icon: Icon, title, description, note }) {
  return (
    <label
      className={cn(
        "flex items-start gap-3 rounded-sm border p-4 transition-colors",
        disabled
          ? "cursor-default border-dashed border-border bg-secondary/30"
          : cn("cursor-pointer", selected ? "border-primary bg-primary/5" : "border-border hover:border-primary/50")
      )}
    >
      <input
        type="radio"
        name="payment-method"
        checked={selected}
        disabled={disabled}
        onChange={onSelect}
        className="mt-1 h-4 w-4 accent-[#174D38]"
      />
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-[14px] font-semibold text-foreground">
          <Icon
            className={cn("h-3.5 w-3.5 shrink-0", disabled ? "text-muted-foreground" : "text-primary")}
            aria-hidden="true"
          />
          {title}
        </p>
        {description && (
          <p className="mt-1 break-words text-[12px] leading-relaxed text-muted-foreground">{description}</p>
        )}
        {note && <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">{note}</p>}
      </div>
    </label>
  );
}

// Bank accounts and mobile wallets are configured by the administrator, so each
// method appears here as soon as its details exist — and shows what to do until then.
export default function PaymentMethodPicker({ gateways = [], banks = [], value, onChange, monthly }) {
  const accountsOf = (type) => banks.filter((account) => (account.method_type || "bank") === type);
  const bankAccounts = accountsOf("bank");
  const jazzcash = accountsOf("jazzcash");
  const easypaisa = accountsOf("easypaisa");

  const wallets = [...jazzcash, ...easypaisa];

  return (
    <div className="space-y-2">
      {bankAccounts.map((account) => (
        <Option
          key={account.id}
          selected={value === `bank:${account.id}`}
          onSelect={() => onChange(`bank:${account.id}`)}
          icon={Building2}
          title={account.bank_name || "Bank transfer"}
          description={accountLine(account)}
          note="Transfer, then submit your reference — our finance team verifies every transfer before a receipt is issued."
        />
      ))}
      {bankAccounts.length === 0 && (
        <Option disabled icon={Building2} title="Bank transfer" note={PENDING_NOTE} />
      )}

      {wallets.map((account) => (
        <Option
          key={account.id}
          selected={value === `bank:${account.id}`}
          onSelect={() => onChange(`bank:${account.id}`)}
          icon={Smartphone}
          title={WALLET_LABELS[account.method_type] || "Mobile wallet"}
          description={accountLine(account)}
          note="Send the amount to this wallet, then submit your transaction ID for verification."
        />
      ))}
      {["jazzcash", "easypaisa"]
        .filter((type) => accountsOf(type).length === 0)
        .map((type) => (
          <Option key={type} disabled icon={Smartphone} title={WALLET_LABELS[type]} note={PENDING_NOTE} />
        ))}

      {gateways.map((gateway) => (
        <Option
          key={gateway.id}
          selected={value === gateway.id}
          onSelect={() => onChange(gateway.id)}
          icon={CreditCard}
          title={gateway.name}
          description={`${gateway.methods.join(" · ")} · Accepts ${gateway.currencies.join(", ")}`}
          note={
            monthly && !gateway.supportsRecurring
              ? "Recurring gifts are not enabled for this provider — your gift will be recorded as one-time."
              : "Card details are entered on the provider's secure page, never on this site."
          }
        />
      ))}
      {gateways.length === 0 && (
        <Option
          disabled
          icon={CreditCard}
          title="Debit / credit card (hosted checkout)"
          note={PENDING_NOTE}
        />
      )}
    </div>
  );
}