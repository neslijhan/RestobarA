import { Meta, StoryObj } from "@storybook/angular";
import { TableCard } from "./table-card";
const meta: Meta<TableCard> = {
  title: "POS/Mesa",
  component: TableCard,
  args: {
    table: {
      id: "M01",
      tenantId: "empresa-a",
      branchId: "centro",
      zone: "Principal",
      capacity: 4,
      status: "Libre",
    },
    consumption: 0,
  },
  render: (args) => ({
    props: args,
    template:
      '<div style="max-width:280px"><rb-table-card [table]="table" [consumption]="consumption" /></div>',
  }),
};
export default meta;
type Story = StoryObj<TableCard>;
export const Libre: Story = {};
export const Ocupada: Story = {
  args: {
    table: { ...meta.args!.table!, status: "Ocupada", waiter: "Carlos" },
    consumption: 8500,
  },
};
export const PorCobrar: Story = {
  args: {
    table: { ...meta.args!.table!, status: "Por cobrar" },
    consumption: 12800,
  },
};
export const Limpieza: Story = {
  args: { table: { ...meta.args!.table!, status: "Limpieza" } },
};
export const Bloqueada: Story = {
  args: { table: { ...meta.args!.table!, status: "Bloqueada" } },
};
