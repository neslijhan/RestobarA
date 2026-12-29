import type { Meta, StoryObj } from "@storybook/angular";
import { ConfirmDialog } from "./confirm-dialog";
const meta: Meta<ConfirmDialog> = {
  title: "UI/Confirmación",
  component: ConfirmDialog,
  args: {
    title: "¿Cancelar la atención de la mesa M01?",
    message: "La mesa quedará libre para otro pedido.",
    confirmLabel: "Cancelar atención",
    dismissLabel: "Continuar atención",
  },
};
export default meta;
type Story = StoryObj<ConfirmDialog>;
export const CancelarAtencion: Story = {};
export const Espera: Story = { args: { busy: true } };
export const ErrorRecuperable: Story = {
  args: {
    error: "No pudimos verificar el estado de la mesa. Vuelve a intentarlo.",
  },
};
export const Oscuro: Story = { globals: { theme: "dark" } };
