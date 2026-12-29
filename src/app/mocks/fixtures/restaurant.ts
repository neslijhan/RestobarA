import { catalog } from "../../core/catalog";
import { Account, Product, Table } from "../../core/contracts";
export function fixtures(): {
  tables: Table[];
  products: Product[];
  accounts: Account[];
} {
  const tables: Table[] = Array.from({ length: 20 }, (_, i) => ({
    id: `M${String(i + 1).padStart(2, "0")}`,
    tenantId: "empresa-a",
    branchId: "centro",
    zone:
      ["Principal", "Terraza", "VIP", "Barra"][Math.floor(i / 5)] || "Barra",
    capacity: i % 3 === 0 ? 6 : 4,
    status: (
      [
        "Libre",
        "Ocupada",
        "Ocupada",
        "Por cobrar",
        "Libre",
        "Limpieza",
        "Ocupada",
        "Libre",
        "Libre",
        "Bloqueada",
      ] as const
    )[i % 10],
    waiter: i % 2 ? "Andrea" : "Carlos",
    guests: 2,
  }));
  const products = catalog();
  const accounts: Account[] = tables
    .filter((t) => ["Ocupada", "Por cobrar"].includes(t.status))
    .map((t) => ({
      tableId: t.id,
      draft: [],
      status: t.status === "Por cobrar" ? "Por cerrar" : "Abierta",
      history: ["Cuenta abierta · turno actual"],
      rounds: [
        {
          id: `initial-${t.id}`,
          time: "19:24",
          lines: [
            {
              id: `line-${t.id}`,
              productId: "wings",
              name: "Alitas BBQ",
              price: 2800,
              quantity: 2,
              configuration: "",
              note: "",
              station: "Cocina",
            },
          ],
          jobs: [
            {
              id: `job-${t.id}`,
              station: "Cocina",
              status: "Enviada (simulada)",
              copy: false,
            },
          ],
        },
      ],
    }));
  return { tables, products, accounts };
}
