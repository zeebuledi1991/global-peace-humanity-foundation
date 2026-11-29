import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Check, Loader2, Lock, Repeat, ShieldCheck } from "lucide-react";
import { startGatewayPayment, submitBankTransferDonation } from "@/lib/payment-fns";
import { submitCheckoutAction } from "@/lib/payments/checkout";
import PaymentMethodPicker from "@/components/checkout/PaymentMethodPicker";
import BankTransferFields from "@/components/checkout/BankTransferFields";
import { COUNTRIES, CURRENCIES } from "@/content/options";
import { formatCurrency } from "@/lib/format";

const PKR_PRESETS = [500, 1000, 2500, 5000, 10000];

// Programme-Specific gifts only: the donor picks one of the three, then one item
// from that list — never a programme and a campaign and a project together.
const SUPPORT_TARGETS = [
  { value: "programme", label: "A Programme", note: "One of our nine programmes" },
  { value: "campaign", label: "A Campaign", note: "Give to one of our appeals" },
  { value: "project", label: "A Project", note: "Fund a specific project" },
];

const DONATION_TYPES = [
  { value: "general", label: "General Donation", note: "Where it is needed most" },
  { value: "programme", label: "Programme-Specific", note: "Choose a programme below" },
  { value: "zakat", label: "Zakat", note: "Managed separately under Shariah principles" },
  { value: "sadaqah", label: "Sadaqah", note: "Ongoing voluntary charity" },
];
import { inputClass, labelClass, selectClass, textareaClass } from "@/components/site/formStyles";
import { cn } from "@/lib/utils";

export default function DonationForm({
  campaigns = [],
  projects = [],
  programs = [],
  methods = { gateways: [], banks: [] },
  initialAmount,
  initialFrequency,
  initialProject,
  initialType,
  initialProgram,
}) {
  const navigate = useNavigate();
  const gateways = methods.gateways || [];
  const banks = methods.banks || [];

  const [frequency, setFrequency] = useState(initialFrequency === "monthly" ? "monthly" : "one_time");
  const [amount, setAmount] = useState(Number(initialAmount) > 0 ? String(initialAmount) : "1000");
  const [currency, setCurrency] = useState(
    !gateways.length || gateways[0].currencies.includes("PKR") ? "PKR" : gateways[0].currencies[0]
  );
  const [donationType, setDonationType] = useState(
    DONATION_TYPES.some((entry) => entry.value === initialType) ? initialType : "general"
  );
  const [programId, setProgramId] = useState(initialProgram || "");
  const [supportTarget, setSupportTarget] = useState(
    initialProgram ? "programme" : initialProject ? "project" : ""
  );
  const [method, setMethod] = useState("");
  const [bank, setBank] = useState({
    bank_account_id: banks[0]?.id || "",
    transfer_reference: "",
    transfer_date: "",
    proof_file_uri: "",
    proof_name: "",
  });
  const [values, setValues] = useState({
    donor_name: "",
    donor_email: "",
    donor_phone: "",
    country: "",
    dedication: "",
    campaign_id: "",
    project_id: initialProject || "",
    website: "",
  });
  const [anonymous, setAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const gateway = gateways.find((entry) => entry.id === method) || null;
  const isBank = method.startsWith("bank:");
  const currencyOptions = gateway
    ? CURRENCIES.filter((option) => gateway.currencies.includes(option.code))
    : CURRENCIES;
  const monthlySupported = !gateway || gateway.supportsRecurring;

  // Everything the donor must choose before the gift can be submitted. Only a
  // Programme-Specific gift needs a programme, campaign or project.
  const causeReady =
    donationType !== "programme"
      ? true
      : supportTarget === "programme"
        ? Boolean(programId)
        : supportTarget === "campaign"
          ? Boolean(values.campaign_id)
          : supportTarget === "project"
            ? Boolean(values.project_id)
            : false;
  const canSubmit = Boolean(method) && Number(amount) > 0 && causeReady;

  const selectedCause =
    donationType !== "programme"
      ? null
      : supportTarget === "programme"
        ? programs.find((program) => program.id === programId)?.title
        : supportTarget === "campaign"
          ? campaigns.find((campaign) => campaign.id === values.campaign_id)?.title
          : supportTarget === "project"
            ? projects.find((project) => project.id === values.project_id)?.title
            : null;

  const update = (field) => (event) => setValues((prev) => ({ ...prev, [field]: event.target.value }));

  const chooseMethod = (next) => {
    setMethod(next);
    setErrors({});
    if (next.startsWith("bank:")) {
      setBank((prev) => ({ ...prev, bank_account_id: next.slice(5) }));
      return;
    }
    const nextGateway = gateways.find((entry) => entry.id === next);
    if (nextGateway) {
      if (!nextGateway.currencies.includes(currency)) setCurrency(nextGateway.currencies[0] || currency);
      if (!nextGateway.supportsRecurring && frequency === "monthly") setFrequency("one_time");
    }
  };

  const customAmount = amount !== "" && !PKR_PRESETS.includes(Number(amount));

  const applyAmount = (preset) => {
    setAmount(String(preset));
    // Preset amounts are in rupees, so switch the currency whenever the method allows it.
    if (!gateway || gateway.currencies.includes("PKR")) setCurrency("PKR");
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const numeric = Number(amount);
    const nextErrors = {};
    if (!method) nextErrors.method = "Choose a payment method.";
    if (!numeric || numeric < 1) nextErrors.amount = "Enter an amount of at least 1.";
    if (values.donor_name.trim().length < 2) nextErrors.donor_name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.donor_email.trim()))
      nextErrors.donor_email = "Enter a valid email address.";
    if (!values.country) nextErrors.country = "Please select your country.";
    if (donationType === "programme") {
      if (!supportTarget)
        nextErrors.support_target = "Choose a programme, a campaign or a project.";
      if (supportTarget === "programme" && !programId)
        nextErrors.program_id = "Choose the programme you would like to support.";
      if (supportTarget === "campaign" && !values.campaign_id)
        nextErrors.campaign_id = "Choose a campaign.";
      if (supportTarget === "project" && !values.project_id)
        nextErrors.project_id = "Choose a project.";
    }
    if (isBank && bank.transfer_reference.trim().length < 2)
      nextErrors.transfer_reference = "Add the reference your bank shows for this transfer.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    const payload = {
      donor_name: values.donor_name,
      donor_email: values.donor_email,
      donor_phone: values.donor_phone,
      country: values.country,
      amount: numeric,
      currency,
      frequency,
      is_anonymous: anonymous,
      dedication: values.dedication,
      donation_type: donationType,
      program_id: donationType === "programme" && supportTarget === "programme" ? programId : "",
      campaign_id:
        donationType === "programme" && supportTarget === "campaign" ? values.campaign_id : "",
      project_id:
        donationType === "programme" && supportTarget === "project" ? values.project_id : "",
      website: values.website,
    };

    try {
      if (isBank) {
        const result = await submitBankTransferDonation({
          data: {
            ...payload,
            bank_account_id: bank.bank_account_id || banks[0]?.id,
            transfer_reference: bank.transfer_reference,
            transfer_date: bank.transfer_date || "",
            proof_file_uri: bank.proof_file_uri || "",
          },
        });
        if (!result?.ok || !result?.reference) {
          toast.error(result?.error || "We could not record your transfer. Please try again.");
          return;
        }
        navigate({ to: "/donation-confirmation", search: { ref: result.reference } });
        return;
      }

      const result = await startGatewayPayment({ data: { ...payload, gateway_id: method } });
      if (!result?.ok) {
        toast.error(result?.error || "The payment could not be started. Please try again.");
        return;
      }
      toast.success("Taking you to the secure checkout…");
      submitCheckoutAction(result.action);
    } catch (error) {
      toast.error(error?.message || "We could not record your donation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="rounded-sm border border-border bg-white p-6 sm:p-8">
      <div className="flex rounded-sm border border-border p-1">
        {[
          { value: "one_time", label: "One-time", icon: Check },
          { value: "monthly", label: "Monthly", icon: Repeat },
        ].map((option) => (
          <button
            key={option.value}
            type="button"
            disabled={option.value === "monthly" && !monthlySupported}
            onClick={() => setFrequency(option.value)}
            aria-pressed={frequency === option.value}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 rounded-sm px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors disabled:cursor-not-allowed disabled:opacity-40",
              frequency === option.value ? "bg-primary text-white" : "text-foreground/70 hover:text-primary"
            )}
          >
            <option.icon className="h-3.5 w-3.5" aria-hidden="true" />
            {option.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <span className={labelClass}>Donation type</span>
        <div className="grid gap-2 sm:grid-cols-2">
          {DONATION_TYPES.map((entry) => (
            <button
              key={entry.value}
              type="button"
              onClick={() => setDonationType(entry.value)}
              aria-pressed={donationType === entry.value}
              className={cn(
                "rounded-sm border px-4 py-3 text-left transition-colors",
                donationType === entry.value
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary"
              )}
            >
              <span className="block text-[13px] font-semibold text-foreground">{entry.label}</span>
              <span className="mt-0.5 block text-[11px] text-muted-foreground">{entry.note}</span>
            </button>
          ))}
        </div>
        {donationType === "zakat" && (
          <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">
            Zakat is recorded separately and is never treated as an unrestricted general donation.
          </p>
        )}
      </div>

      <div className="mt-6">
        <span className={labelClass}>Choose an amount (PKR)</span>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {PKR_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => applyAmount(preset)}
              aria-pressed={Number(amount) === preset}
              className={cn(
                "rounded-sm border px-2 py-3 text-[13px] font-semibold transition-colors",
                Number(amount) === preset
                  ? "border-primary bg-primary text-white"
                  : "border-border text-foreground hover:border-primary hover:text-primary"
              )}
            >
              Rs {preset.toLocaleString("en-US")}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setAmount("")}
            aria-pressed={customAmount}
            className={cn(
              "rounded-sm border px-2 py-3 text-[13px] font-semibold transition-colors",
              customAmount
                ? "border-primary bg-primary text-white"
                : "border-border text-foreground hover:border-primary hover:text-primary"
            )}
          >
            Custom
          </button>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
          <div>
            <label className={labelClass} htmlFor="donation-amount">
              Amount ({currency})
            </label>
            <input
              id="donation-amount"
              type="number"
              min="1"
              step="1"
              required
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className={inputClass}
            />
            {errors.amount && <p className="mt-1 text-[12px] text-destructive">{errors.amount}</p>}
          </div>
          <div>
            <label className={labelClass} htmlFor="donation-currency">
              Currency
            </label>
            <select
              id="donation-currency"
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
              className={selectClass}
            >
              {currencyOptions.map((option) => (
                <option key={option.code} value={option.code}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p className="mt-2 text-[12px] text-muted-foreground">
          {frequency === "monthly"
            ? "You are setting up a monthly commitment with the selected provider."
            : "You are making a one-time gift."}
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="donor-name">
            Full name *
          </label>
          <input
            id="donor-name"
            required
            value={values.donor_name}
            onChange={update("donor_name")}
            className={inputClass}
          />
          {errors.donor_name && <p className="mt-1 text-[12px] text-destructive">{errors.donor_name}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="donor-email">
            Email *
          </label>
          <input
            id="donor-email"
            type="email"
            required
            value={values.donor_email}
            onChange={update("donor_email")}
            className={inputClass}
          />
          {errors.donor_email && <p className="mt-1 text-[12px] text-destructive">{errors.donor_email}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="donor-country">
            Country *
          </label>
          <select
            id="donor-country"
            required
            value={values.country}
            onChange={update("country")}
            className={selectClass}
          >
            <option value="">Select country</option>
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {errors.country && <p className="mt-1 text-[12px] text-destructive">{errors.country}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="donor-phone">
            Phone (optional)
          </label>
          <input id="donor-phone" value={values.donor_phone} onChange={update("donor_phone")} className={inputClass} />
        </div>
      </div>

      {donationType === "programme" && (
        <div className="mt-6">
          <span className={labelClass}>What would you like to support?</span>
          <div className="grid gap-2 sm:grid-cols-3">
            {SUPPORT_TARGETS.map((target) => (
              <button
                key={target.value}
                type="button"
                onClick={() => setSupportTarget(target.value)}
                aria-pressed={supportTarget === target.value}
                className={cn(
                  "rounded-sm border px-4 py-3 text-left transition-colors",
                  supportTarget === target.value
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary"
                )}
              >
                <span className="block text-[13px] font-semibold text-foreground">{target.label}</span>
                <span className="mt-0.5 block text-[11px] text-muted-foreground">{target.note}</span>
              </button>
            ))}
          </div>
          {errors.support_target && (
            <p className="mt-1 text-[12px] text-destructive">{errors.support_target}</p>
          )}

          {supportTarget === "programme" && (
            <div className="mt-4">
              <label className={labelClass} htmlFor="donor-programme">
                Select a programme *
              </label>
              <select
                id="donor-programme"
                value={programId}
                onChange={(event) => setProgramId(event.target.value)}
                className={selectClass}
              >
                <option value="">— Select a programme —</option>
                {programs.map((program) => (
                  <option key={program.id} value={program.id}>
                    {program.title}
                  </option>
                ))}
              </select>
              {errors.program_id && (
                <p className="mt-1 text-[12px] text-destructive">{errors.program_id}</p>
              )}
            </div>
          )}

          {supportTarget === "campaign" && (
            <div className="mt-4">
              <label className={labelClass} htmlFor="donor-campaign">
                Select a campaign *
              </label>
              <select
                id="donor-campaign"
                value={values.campaign_id}
                onChange={update("campaign_id")}
                className={selectClass}
              >
                <option value="">— Select a campaign —</option>
                {campaigns.map((campaign) => (
                  <option key={campaign.id} value={campaign.id}>
                    {campaign.title}
                  </option>
                ))}
              </select>
              {errors.campaign_id && (
                <p className="mt-1 text-[12px] text-destructive">{errors.campaign_id}</p>
              )}
            </div>
          )}

          {supportTarget === "project" && (
            <div className="mt-4">
              <label className={labelClass} htmlFor="donor-project">
                Select a project *
              </label>
              <select
                id="donor-project"
                value={values.project_id}
                onChange={update("project_id")}
                className={selectClass}
              >
                <option value="">— Select a project —</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.title}
                  </option>
                ))}
              </select>
              {errors.project_id && (
                <p className="mt-1 text-[12px] text-destructive">{errors.project_id}</p>
              )}
            </div>
          )}
        </div>
      )}

      <div className="mt-4">
        <label className={labelClass} htmlFor="donor-dedication">
          Dedication message (optional)
        </label>
        <textarea
          id="donor-dedication"
          value={values.dedication}
          onChange={update("dedication")}
          maxLength={400}
          placeholder="Dedicate this gift or leave a short message"
          className={textareaClass}
        />
      </div>

      <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-sm border border-border p-4">
        <input
          type="checkbox"
          checked={anonymous}
          onChange={(event) => setAnonymous(event.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[#174D38]"
        />
        <span className="text-[13px] leading-relaxed text-foreground/80">
          Give anonymously — your name will not be shown publicly. We still keep your details for your
          receipt.
        </span>
      </label>

      <div className="mt-6">
        <span className={labelClass}>Payment method</span>
        <PaymentMethodPicker
          gateways={gateways}
          banks={banks}
          value={method}
          onChange={chooseMethod}
          monthly={frequency === "monthly"}
        />
        {errors.method && <p className="mt-1 text-[12px] text-destructive">{errors.method}</p>}
        {isBank && banks.length > 0 && (
          <BankTransferFields banks={banks} value={bank} onChange={(patch) => setBank((prev) => ({ ...prev, ...patch }))} error={errors} />
        )}
      </div>

      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={values.website}
        onChange={update("website")}
        className="hidden"
        aria-hidden="true"
      />

      <div className="mt-6 rounded-sm border border-border bg-mist px-4 py-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Your donation
        </p>
        <p className="mt-1 text-[13px] leading-relaxed text-foreground">
          {formatCurrency(Number(amount) || 0, currency)} · {frequency === "monthly" ? "Monthly" : "One-time"}
          {selectedCause ? ` · ${selectedCause}` : ""}
        </p>
      </div>

      <button
        type="submit"
        disabled={loading || !canSubmit}
        className="mt-4 inline-flex h-13 w-full items-center justify-center gap-2 rounded-sm bg-primary px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-foreground disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        Complete Your Gift
      </button>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          Card details are entered on the provider's secure page, never here
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          Donations verified before receipts
        </span>
      </div>
    </form>
  );
}