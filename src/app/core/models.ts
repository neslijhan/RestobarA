export type TableStatus =
  "Libre" | "Ocupada" | "Por cobrar" | "Limpieza" | "Bloqueada";
export interface Table {
  id: string;
  tenantId: string;
  branchId: string;
  zone: string;
  capacity: number;
  status: TableStatus;
  waiter?: string;
  guests?: number;
  reference?: string;
}
export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  station: "Cocina" | "Barra";
  available: boolean;
  variants?: string[];
  image?: string;
}
export interface Line {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  configuration: string;
  note: string;
  station: string;
}
export interface PrintJob {
  id: string;
  station: string;
  status: "Enviada (simulada)" | "Error" | "Incierta";
  copy: boolean;
}
export interface Round {
  id: string;
  lines: Line[];
  jobs: PrintJob[];
  time: string;
}
export interface Account {
  tableId: string;
  draft: Line[];
  rounds: Round[];
  status: "Abierta" | "Por cerrar";
  history: string[];
}

export interface TableState {
  table: Table;
  version: number;
  account: Account | null;
}
export type OrderAction =
  | {
      kind: "add";
      productId: string;
      quantity: number;
      variant: string;
      extra: boolean;
      note: string;
      editId?: string;
    }
  | { kind: "quantity"; lineId: string; delta: number }
  | { kind: "confirm" | "prebill" | "reopen" | "cancel" };
