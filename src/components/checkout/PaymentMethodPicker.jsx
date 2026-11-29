import { Building2, CreditCard, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

const WALLET_LABELS = { jazzcash: "JazzCash", easypaisa: "Easypaisa" };

const EMPTY_MESSAGE =
  "We're setting up secure payment options for you. Please check back soon — or contact us and our team will gladly help you complete your gift.";

function accountLine(account) {
  return [
    account.account_title,
    account.account_number ? `A/c ${account.account_number}` : "",
    account.iban ? `IBAN ${account.iban}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

function Option({ selected, onSelect, icon: Icon, title, description, note }) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-sm border p-4 transition-colors",
        selected ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
      )}
    >
      <input
        type="radio"
        name="payment-method"
        checked={selected}
        onChange={onSelect}
        className="mt-1 h-4 w-4 accent-[#174D38]"
      />
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-[14px] font-semibold text-foreground">
          <Icon className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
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

// Only methods the administrator has added and switched on reach the browser, so
// everything rendered here is selectable. A method that is off is never shown at
// all — and when nothing is enabled the visitor sees one friendly message.
export default function PaymentMethodPicker({ gateways = [], banks = [], value, onChange, monthly }) {
  const bankAccounts = banks.filter((account) => (account.method_type || "bank") === "bank");
  const wallets = banks.filter((account) => ["jazzcash", "easypaisa"].includes(account.method_type));

  if (bankAccounts.length + wallets.length + gateways.length === 0) {
    return (
      <p className="rounded-sm border border-border bg-mist p-4 text-[13px] leading-relaxed text-muted-foreground">
        {EMPTY_MESSAGE}
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {bankAccounts.map((account) => (
        <Option
          key={account.id}
          selected={value === `bank:${account.id}`}
          onSelect={() => onChange(`bank:${account.id}`)}
          icon={Building2}
          title="Bank Transfer"
          description={accountLine(account)}
          note="Transfer, then submit your reference — our finance team verifies every transfer before a receipt is issued."
        />
      ))}

      {wallets.map((account) => (
        <Option
          key={account.id}
          selected={value === `bank:${account.id}`}
          onSelect={() => onChange(`bank:${account.id}`)}
          icon={Smartphone}
          title={WALLET_LABELS[account.method_type]}
          description={accountLine(account)}
          note="Send the amount to this wallet, then submit your transaction ID for verification."
        />
      ))}

      {gateways.map((gateway) => (
        <Option
          key={gateway.id}
          selected={value === gateway.id}
          onSelect={() => onChange(gateway.id)}
          icon={CreditCard}
          title={gateway.provider === "meezan" ? "Meezan Bank" : "Debit / Credit Card"}
          description={`Secure checkout · Accepts ${gateway.currencies.join(", ")}`}
          note={
            monthly && !gateway.supportsRecurring
              ? "Recurring gifts are not enabled for this provider — your gift will be recorded as one-time."
              : "Card details are entered on the provider's secure page, never on this site."
          }
        />
      ))}
    </div>
  );
}