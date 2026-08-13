"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { CustomerData, OrderMode, PaymentMethod } from "@/types";
import { restaurantConfig } from "@/config/restaurant";
import CartItemsView from "@/components/cart/CartItemsView";
import ModalidadStep from "@/components/checkout/steps/ModalidadStep";
import DatosStep from "@/components/checkout/steps/DatosStep";
import PagoStep from "@/components/checkout/steps/PagoStep";
import ConfirmacionStep from "@/components/checkout/steps/ConfirmacionStep";

export type CheckoutStep = "cart" | "modalidad" | "datos" | "pago" | "confirmacion";

export default function CartDrawer() {
  const { isCartOpen, closeCart, items, subtotal } = useCart();
  const [step, setStep] = useState<CheckoutStep>("cart");

  const [mode, setMode] = useState<OrderMode>("domicilio");
  const [customer, setCustomer] = useState<CustomerData>({ name: "", phone: "", address: "" });
  const [payment, setPayment] = useState<PaymentMethod | null>(null);
  const [cashGiven, setCashGiven] = useState<number | undefined>(undefined);

  function handleClose() {
    closeCart();
    // Si el pedido ya fue confirmado, al cerrar reiniciamos el flujo.
    if (step === "confirmacion") {
      setStep("cart");
    }
  }

  const titles: Record<CheckoutStep, string> = {
    cart: "Tu carrito",
    modalidad: "Modalidad de entrega",
    datos: "Tus datos",
    pago: "Método de pago",
    confirmacion: "Revisa tu pedido",
  };

  return (
    <>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/50"
          onClick={handleClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md bg-beige shadow-2xl transition-transform duration-300 flex flex-col ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
      >
        <div className="flex items-center justify-between border-b border-wood/15 px-5 py-4">
          <h2 className="font-display text-xl text-wood">{titles[step]}</h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar carrito"
            className="flex h-11 w-11 items-center justify-center text-wood"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {step === "cart" && <CartItemsView onContinue={() => setStep("modalidad")} />}

          {step === "modalidad" && (
            <ModalidadStep
              mode={mode}
              setMode={setMode}
              subtotal={subtotal}
              onBack={() => setStep("cart")}
              onContinue={() => setStep("datos")}
            />
          )}

          {step === "datos" && (
            <DatosStep
              mode={mode}
              customer={customer}
              setCustomer={setCustomer}
              onBack={() => setStep("modalidad")}
              onContinue={() => setStep("pago")}
            />
          )}

          {step === "pago" && (
            <PagoStep
              payment={payment}
              setPayment={setPayment}
              cashGiven={cashGiven}
              setCashGiven={setCashGiven}
              total={mode === "domicilio" ? subtotal + restaurantConfig.delivery.fee : subtotal}
              onBack={() => setStep("datos")}
              onContinue={() => setStep("confirmacion")}
            />
          )}

          {step === "confirmacion" && payment && (
            <ConfirmacionStep
              items={items}
              subtotal={subtotal}
              mode={mode}
              customer={customer}
              payment={payment}
              cashGiven={cashGiven}
              onEdit={() => setStep("cart")}
              onSent={() => {
                closeCart();
                setStep("cart");
              }}
            />
          )}
        </div>
      </aside>
    </>
  );
}
