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
  const products: Product[] = [
    {
      id: "burger",
      name: "Hamburguesa de la casa",
      description: "Carne a la parrilla, cheddar y nuestra salsa especial.",
      category: "Hamburguesas",
      price: 2500,
      station: "Cocina",
      available: true,
      variants: ["Término medio", "Bien cocida"],
      image: "burger",
    },
    {
      id: "wings",
      name: "Alitas BBQ",
      description: "Crujientes, bañadas en BBQ. Acompañadas de papas.",
      category: "Para compartir",
      price: 2800,
      station: "Cocina",
      available: true,
      image: "wings",
    },
    {
      id: "fries",
      name: "Papas de la casa",
      description: "Papas doradas con hierbas y salsa de ajo.",
      category: "Para compartir",
      price: 1600,
      station: "Cocina",
      available: true,
      image: "fries",
    },
    {
      id: "pisco",
      name: "Pisco Sour",
      description: "Pisco, limón fresco y el balance perfecto.",
      category: "Cócteles",
      price: 2200,
      station: "Barra",
      available: true,
      image: "pisco",
    },
    {
      id: "beer",
      name: "Cerveza artesanal",
      description: "Golden ale · refrescante y ligera · 330 ml.",
      category: "Bebidas",
      price: 1200,
      station: "Barra",
      available: true,
      image: "beer",
    },
    {
      id: "lemon",
      name: "Limonada de hierbabuena",
      description: "Limón fresco, hierbabuena y hielo.",
      category: "Bebidas",
      price: 1000,
      station: "Barra",
      available: true,
      image: "lemon",
    },
    {
      id: "steak",
      name: "Lomo saltado",
      description: "El clásico de siempre, salteado al wok.",
      category: "Fondos",
      price: 3800,
      station: "Cocina",
      available: false,
      image: "steak",
    },
  ];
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
