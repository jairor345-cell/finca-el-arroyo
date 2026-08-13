"use client";

import { useMemo, useState } from "react";
import { CreditCard, Banknote, CheckCircle2 } from "lucide-react";
import { PaymentMethod } from "@/types";

type Props = {
  payment: PaymentMethod | null;
  setPayment: (p: PaymentMethod) => void;
  cashGiven: number | undefined;
  setCashGiven: (n: number | undefined) => void;
  total: number;
  onBack: () => void;
  onContinue: () => void;
};

export default function PagoStep({
  payment,
  setPayment,
  cashGiven,
  setCashGiven,
  total,
  onBack,
  onContinue,
}: Props) {
  const [cardConfirmed, setCardConfirmed] = useState(false);
  const [cardForm, setCardForm] = useState({ name: "", number: "", expiry: "", cvv: "" });

  const change = useMemo(() => {
    if (cashGiven === undefined) return undefined;
    return Math.round((cashGiven - total) * 100) / 100;
  }, [cashGiven, total]);

  const cashValid = cashGiven !== undefined && cashGiven >= total;
  const cardValid =
    cardForm.name.trim().length > 0 &&
    cardForm.number.replace(/\s/g, "").length >= 12 &&
    cardForm.expiry.trim().length > 0 &&
    cardForm.cvv.trim().length >= 3;

  const canContinue =
    (payment === "efectivo" && cashValid) || (payment === "tarjeta" && cardConfirmed);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-wood/10 pb-4">
        <span className="font-body text-charcoal/70">Total a pagar</span>
        <span className="font-display text-xl text-wood">${total.toFixed(2)}</span>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setPayment("tarjeta")}
          className={`flex-1 flex flex-col items-center gap-2 rounded-xl border p-4 transition-colors duration-300 ${
            payment === "tarjeta" ? "border-mustard bg-mustard/10" : "border-wood/20"
          }`}
        >
          <CreditCard className="text-wood" />
          <span className="font-body text-sm">Tarjeta</span>
        </button>
        <button
          type="button"
          onClick={() => setPayment("efectivo")}
          className={`flex-1 flex flex-col items-center gap-2 rounded-xl border p-4 transition-colors duration-300 ${
            payment === "efectivo" ? "border-mustard bg-mustard/10" : "border-wood/20"
          }`}
        >
          <Banknote className="text-wood" />
          <span className="font-body text-sm">Efectivo</span>
        </button>
      </div>

      {payment === "tarjeta" && !cardConfirmed && (
        <div className="flex flex-col gap-3 rounded-xl border border-wood/15 p-4">
          <p className="font-body text-xs text-charcoal/50">
            Simulación de pago — no se procesan pagos reales.
          </p>
          <input
            type="text"
            placeholder="Nombre en la tarjeta"
            value={cardForm.name}
            onChange={(e) => setCardForm({ ...cardForm, name: e.target.value })}
            className="min-h-[48px] rounded-lg border border-wood/25 bg-white/70 px-4 font-body"
          />
          <input
            type="text"
            placeholder="Número de tarjeta"
            inputMode="numeric"
            value={cardForm.number}
            onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })}
            className="min-h-[48px] rounded-lg border border-wood/25 bg-white/70 px-4 font-body"
          />
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="MM/AA"
              value={cardForm.expiry}
              onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
              className="min-h-[48px] flex-1 rounded-lg border border-wood/25 bg-white/70 px-4 font-body"
            />
            <input
              type="text"
              placeholder="CVV"
              inputMode="numeric"
              value={cardForm.cvv}
              onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value })}
              className="min-h-[48px] w-24 rounded-lg border border-wood/25 bg-white/70 px-4 font-body"
            />
          </div>
          <button
            type="button"
            disabled={!cardValid}
            onClick={() => setCardConfirmed(true)}
            className="btn-primary mt-1 disabled:opacity-40"
          >
            Confirmar tarjeta
          </button>
        </div>
      )}

      {payment === "tarjeta" && cardConfirmed && (
        <div className="flex items-center gap-2 rounded-xl border border-green-700/30 bg-green-700/10 p-4 text-green-800">
          <CheckCircle2 size={20} />
          <span className="font-body text-sm">Pago simulado correctamente.</span>
        </div>
      )}

      {payment === "efectivo" && (
        <div className="flex flex-col gap-3 rounded-xl border border-wood/15 p-4">
          <label htmlFor="cash" className="font-body text-sm text-charcoal/70">
            ¿Con cuánto pagarás?
          </label>
          <input
            id="cash"
            type="number"
            min={0}
            step={0.5}
            inputMode="decimal"
            value={cashGiven ?? ""}
            onChange={(e) =>
              setCashGiven(e.target.value === "" ? undefined : parseFloat(e.target.value))
            }
            className="min-h-[48px] rounded-lg border border-wood/25 bg-white/70 px-4 font-body"
            placeholder={`Mínimo $${total.toFixed(2)}`}
          />
          {cashGiven !== undefined && cashGiven < total && (
            <p className="text-sm text-red-700 font-body">
              El monto debe ser mayor o igual al total (${total.toFixed(2)}).
            </p>
          )}
          {cashValid && change !== undefined && (
            <p className="font-body text-charcoal">
              Cambio: <span className="font-bold text-wood">${change.toFixed(2)}</span>
            </p>
          )}
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onBack} className="btn-outline flex-1">
          Atrás
        </button>
        <button
          type="button"
          disabled={!canContinue}
          onClick={onContinue}
          className="btn-primary flex-1 disabled:opacity-40"
        >
          Continuar
        </button>
      </div>
    </div>
  );
}
