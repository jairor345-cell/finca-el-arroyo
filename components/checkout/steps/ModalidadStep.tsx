"use client";

import { OrderMode } from "@/types";
import { restaurantConfig } from "@/config/restaurant";

type Props = {
  mode: OrderMode;
  setMode: (mode: OrderMode) => void;
  subtotal: number;
  onBack: () => void;
  onContinue: () => void;
};

const DELIVERY_FEE = restaurantConfig.delivery.fee;

export default function ModalidadStep({ mode, setMode, subtotal, onBack, onContinue }: Props) {
  const total = mode === "domicilio" ? subtotal + DELIVERY_FEE : subtotal;

  return (
    <div className="flex flex-col gap-6">
      <fieldset className="flex flex-col gap-3">
        <legend className="font-body text-charcoal/70 mb-1">¿Cómo quieres recibir tu pedido?</legend>

        <label
          className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors duration-300 ${
            mode === "domicilio" ? "border-mustard bg-mustard/10" : "border-wood/20"
          }`}
        >
          <input
            type="radio"
            name="modalidad"
            checked={mode === "domicilio"}
            onChange={() => setMode("domicilio")}
            className="h-5 w-5 accent-mustard"
          />
          <div>
            <p className="font-body font-semibold text-charcoal">Domicilio</p>
            <p className="font-body text-sm text-charcoal/60">+ ${DELIVERY_FEE.toFixed(2)} de envío</p>
          </div>
        </label>

        <label
          className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors duration-300 ${
            mode === "recoger" ? "border-mustard bg-mustard/10" : "border-wood/20"
          }`}
        >
          <input
            type="radio"
            name="modalidad"
            checked={mode === "recoger"}
            onChange={() => setMode("recoger")}
            className="h-5 w-5 accent-mustard"
          />
          <div>
            <p className="font-body font-semibold text-charcoal">Recoger en restaurante</p>
            <p className="font-body text-sm text-charcoal/60">Sin costo adicional</p>
          </div>
        </label>
      </fieldset>

      <div className="flex items-center justify-between border-t border-wood/10 pt-4">
        <span className="font-body text-charcoal/70">Total</span>
        <span className="font-display text-xl text-wood">${total.toFixed(2)}</span>
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={onBack} className="btn-outline flex-1">
          Atrás
        </button>
        <button type="button" onClick={onContinue} className="btn-primary flex-1">
          Continuar
        </button>
      </div>
    </div>
  );
}
