"use client";

import { useMemo, useState } from "react";
import { CustomerData, OrderMode } from "@/types";

type Props = {
  mode: OrderMode;
  customer: CustomerData;
  setCustomer: (c: CustomerData) => void;
  onBack: () => void;
  onContinue: () => void;
};

export default function DatosStep({ mode, customer, setCustomer, onBack, onContinue }: Props) {
  const [touched, setTouched] = useState(false);

  const errors = useMemo(() => {
    const e: Partial<Record<keyof CustomerData, string>> = {};
    if (!customer.name.trim()) e.name = "El nombre es obligatorio.";
    if (!customer.phone.trim()) {
      e.phone = "El teléfono es obligatorio.";
    } else if (!/^[0-9+\s-]{7,15}$/.test(customer.phone.trim())) {
      e.phone = "Ingresa un número de teléfono válido.";
    }
    if (mode === "domicilio" && !customer.address?.trim()) {
      e.address = "La dirección es obligatoria para entregas a domicilio.";
    }
    return e;
  }, [customer, mode]);

  const isValid = Object.keys(errors).length === 0;

  function handleContinue() {
    setTouched(true);
    if (isValid) onContinue();
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="font-body text-sm text-charcoal/70">
          Nombre *
        </label>
        <input
          id="name"
          type="text"
          value={customer.name}
          onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
          className="min-h-[48px] rounded-lg border border-wood/25 bg-white/70 px-4 font-body"
          aria-invalid={touched && !!errors.name}
          aria-describedby="name-error"
        />
        {touched && errors.name && (
          <p id="name-error" className="text-sm text-red-700 font-body">
            {errors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="font-body text-sm text-charcoal/70">
          Teléfono *
        </label>
        <input
          id="phone"
          type="tel"
          value={customer.phone}
          onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
          className="min-h-[48px] rounded-lg border border-wood/25 bg-white/70 px-4 font-body"
          aria-invalid={touched && !!errors.phone}
          aria-describedby="phone-error"
        />
        {touched && errors.phone && (
          <p id="phone-error" className="text-sm text-red-700 font-body">
            {errors.phone}
          </p>
        )}
      </div>

      {mode === "domicilio" && (
        <div className="flex flex-col gap-1">
          <label htmlFor="address" className="font-body text-sm text-charcoal/70">
            Dirección *
          </label>
          <textarea
            id="address"
            value={customer.address}
            onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
            rows={3}
            className="rounded-lg border border-wood/25 bg-white/70 px-4 py-3 font-body"
            aria-invalid={touched && !!errors.address}
            aria-describedby="address-error"
          />
          {touched && errors.address && (
            <p id="address-error" className="text-sm text-red-700 font-body">
              {errors.address}
            </p>
          )}
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onBack} className="btn-outline flex-1">
          Atrás
        </button>
        <button type="button" onClick={handleContinue} className="btn-primary flex-1">
          Continuar
        </button>
      </div>
    </div>
  );
}
