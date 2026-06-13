import { savePricingAction } from "@/app/actions";
import { loadPricing } from "@/lib/finance";
import { BRAND } from "@/lib/brand";

export const dynamic = "force-dynamic";

export default async function PricingPage() {
  const p = await loadPricing();

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6">
        <h1 className="text-xl font-bold tracking-tight text-zinc-900">
          Pricing
        </h1>
        <p className="text-sm text-zinc-500">
          Live config — the very next quote uses these numbers. Changes are
          audited.
        </p>
      </div>

      <form
        action={savePricingAction}
        className="rounded-2xl border border-zinc-200 bg-white p-6"
      >
        <h2 className="mb-3 text-sm font-bold text-zinc-900">Fare (ZAR)</h2>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Base fare" name="fareBase" value={p.fareBase} />
          <Field label="Per km" name="farePerKm" value={p.farePerKm} />
        </div>

        <h2 className="mb-3 mt-6 text-sm font-bold text-zinc-900">
          Tier multipliers
        </h2>
        <div className="grid grid-cols-3 gap-4">
          <Field label={`${BRAND.name} Go`} name="multGo" value={p.tierMultipliers.go} />
          <Field label={`${BRAND.name} XL`} name="multXl" value={p.tierMultipliers.xl} />
          <Field label={`${BRAND.name} Max`} name="multMax" value={p.tierMultipliers.max} />
        </div>

        <h2 className="mb-3 mt-6 text-sm font-bold text-zinc-900">
          Commission & fees
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <Field
            label="Commission (%)"
            name="commissionPctPercent"
            value={Math.round(p.commissionPct * 100)}
          />
          <Field label="Cancel fee (R)" name="cancelFee" value={p.cancelFee} />
          <Field
            label="Free waiting (min)"
            name="waitFreeMin"
            value={p.waitFreeMin}
          />
          <Field
            label="Waiting (R/min after)"
            name="waitPerMin"
            value={p.waitPerMin}
          />
          <Field
            label="Cash-debt cap (R)"
            name="cashDebtCapZar"
            value={p.cashDebtCapZar}
          />
          <label className="flex items-center gap-2 self-end pb-2 text-sm text-zinc-700">
            <input
              type="checkbox"
              name="cashEnabled"
              defaultChecked={p.cashEnabled}
              className="h-4 w-4"
            />
            Cash trips enabled
          </label>
        </div>

        <button
          className="mt-7 w-full rounded-xl px-4 py-3 text-sm font-bold text-white"
          style={{ background: BRAND.accent }}
        >
          Save pricing
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  value,
}: {
  label: string;
  name: string;
  value: number;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-xs font-semibold text-zinc-500">
        {label}
      </span>
      <input
        name={name}
        type="number"
        step="0.01"
        min="0"
        defaultValue={value}
        className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm"
        required
      />
    </label>
  );
}
