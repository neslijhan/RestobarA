import { Meta, StoryObj } from "@storybook/angular";
import { ProductCard } from "./product-card";
const meta: Meta<ProductCard> = {
  title: "POS/Producto",
  component: ProductCard,
  args: {
    product: {
      id: "burger",
      name: "Hamburguesa de la casa",
      description: "Carne a la parrilla, cheddar y salsa de la casa.",
      category: "Hamburguesas",
      price: 2500,
      station: "Cocina",
      available: true,
      image: "burger",
    },
  },
  render: (args) => ({
    props: args,
    template:
      '<div style="max-width:320px"><rb-product-card [product]="product" /></div>',
  }),
};
export default meta;
export const Disponible: StoryObj<ProductCard> = {};
export const Agotado: StoryObj<ProductCard> = {
  args: { product: { ...meta.args!.product!, available: false } },
};
export const NombreLargo: StoryObj<ProductCard> = {
  args: {
    product: {
      ...meta.args!.product!,
      name: "Hamburguesa especial de la casa con doble carne y queso cheddar",
    },
  },
};
