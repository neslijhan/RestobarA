import { randomUUID } from "node:crypto";
import type {
  Account,
  Line,
  OrderAction,
  TableState,
  Product,
} from "../../src/app/core/models";
import { catalog } from "../../src/app/core/catalog";

export class Conflict extends Error {}
function product(id: string): Product {
  const item = catalog().find((p) => p.id === id && p.available);
  if (!item) throw new Conflict("Producto no disponible.");
  return item;
}
function changeLine(
  account: Account,
  action: Extract<OrderAction, { kind: "add" }>,
) {
  const item = product(action.productId);
  if (item.variants && !item.variants.includes(action.variant))
    throw new Conflict("Selecciona el término de la carne.");
  if (!item.variants && (action.variant || action.extra))
    throw new Conflict("Configuración no disponible.");
  const line: Line = {
    id: action.editId ?? randomUUID(),
    productId: item.id,
    name: item.name,
    quantity: action.quantity,
    price: item.price + (action.extra ? 400 : 0),
    configuration: [
      action.variant,
      action.extra ? "Extra queso (+ S/ 4.00)" : "",
    ]
      .filter(Boolean)
      .join(" · "),
    note: action.note,
    station: item.station,
  };
  if (!action.editId) {
    account.draft.push(line);
    return;
  }
  const index = account.draft.findIndex(
    (l) => l.id === action.editId && l.productId === item.id,
  );
  if (index < 0) throw new Conflict("El producto ya no está en el borrador.");
  account.draft[index] = line;
}
function quantity(
  account: Account,
  action: Extract<OrderAction, { kind: "quantity" }>,
) {
  const line = account.draft.find((l) => l.id === action.lineId);
  if (!line) throw new Conflict("El producto ya no está en el borrador.");
  const next = line.quantity + action.delta;
  if (next > 99 || next < 0)
    throw new Conflict("La cantidad debe estar entre 1 y 99.");
  if (action.delta > 0) product(line.productId);
  line.quantity = next;
  account.draft = account.draft.filter((l) => l.quantity > 0);
}
function confirm(account: Account) {
  if (!account.draft.length)
    throw new Conflict("Agrega productos antes de confirmar.");
  const lines = account.draft;
  const stations = new Set(lines.map((l) => product(l.productId).station));
  account.rounds.push({
    id: randomUUID(),
    lines,
    time: new Date().toLocaleTimeString("es-PE", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    jobs: [...stations].map((station) => ({
      id: randomUUID(),
      station,
      status: "Enviada (simulada)",
      copy: false,
    })),
  });
  account.draft = [];
  account.history.push("Comanda registrada");
}
function prebill(state: TableState, account: Account) {
  if (account.draft.length)
    throw new Conflict("Confirma o retira los productos pendientes.");
  if (!account.rounds.length)
    throw new Conflict("La cuenta todavía no tiene consumo.");
  account.status = "Por cerrar";
  state.table.status = "Por cobrar";
  account.history.push("Precuenta solicitada");
}
function cancel(state: TableState, account: Account) {
  if (account.draft.length || account.rounds.length)
    throw new Conflict(
      "Solo puedes cancelar una atención vacía sin comandas enviadas.",
    );
  account.history.push("Atención cancelada");
  state.table.status = "Libre";
  state.account = null;
}
function active(state: TableState, action: OrderAction): Account {
  if (
    !state.account &&
    action.kind === "add" &&
    state.table.status === "Libre"
  ) {
    state.account = {
      tableId: state.table.id,
      draft: [],
      rounds: [],
      status: "Abierta",
      history: ["Pedido iniciado"],
    };
    state.table.status = "Ocupada";
  }
  if (!state.account) throw new Conflict("La mesa no tiene un pedido activo.");
  return state.account;
}
export function applyOrder(state: TableState, action: OrderAction) {
  const account = active(state, action);
  if (action.kind === "reopen") {
    if (account.status !== "Por cerrar")
      throw new Conflict("La atención ya está abierta.");
    account.status = "Abierta";
    state.table.status = "Ocupada";
    account.history.push("Atención reabierta");
    return;
  }
  if (account.status !== "Abierta")
    throw new Conflict("Reabre la atención para modificar el pedido.");
  switch (action.kind) {
    case "add":
      return changeLine(account, action);
    case "quantity":
      return quantity(account, action);
    case "confirm":
      return confirm(account);
    case "prebill":
      return prebill(state, account);
    case "cancel":
      return cancel(state, account);
  }
}
