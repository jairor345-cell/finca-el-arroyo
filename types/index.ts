export type Category =
  | "piqueos"
  | "tradicionales"
  | "parrilladas"
  | "postres"
  | "bebidas";

export type PriceVariant = {
  label: string;
  price: number;
};

export type Product = {
  id: string;
  name: string;
  category: Category;
  description?: string;
  /** Precio único del producto. Usar `variants` en su lugar si el producto tiene más de un precio. */
  price?: number;
  /** Variantes de precio (ej. porciones) cuando el menú original define más de un valor. */
  variants?: PriceVariant[];
  /** Ruta de la imagen en /public. Si no existe, la tarjeta se muestra sin foto (nunca stock). */
  image?: string;
};

export type CartItem = {
  productId: string;
  name: string;
  unitPrice: number;
  variantLabel?: string;
  quantity: number;
};

export type OrderMode = "domicilio" | "recoger";

export type PaymentMethod = "tarjeta" | "efectivo";

export type CustomerData = {
  name: string;
  phone: string;
  address?: string;
};
