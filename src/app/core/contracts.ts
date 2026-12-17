import { InjectionToken, Signal } from "@angular/core";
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
export type Scenario =
  | "Normal"
  | "Catálogo vacío"
  | "Error de carga"
  | "Impresión parcial"
  | "Impresión incierta"
  | "Sin conexión"
  | "Permiso denegado";
export interface RestaurantPort {
  tables: Signal<Table[]>;
  products: Signal<Product[]>;
  accounts: Signal<Account[]>;
  scenario: Signal<Scenario>;
  load(): Promise<void>;
  setScenario(s: Scenario): void;
  reset(): void;
  open(
    id: string,
    guests: number,
    reference: string,
    waiter?: string,
  ): Promise<void>;
  add(
    id: string,
    product: Product,
    quantity: number,
    variant: string,
    extra: boolean,
    note: string,
    editId?: string,
  ): void;
  quantity(id: string, lineId: string, delta: number): void;
  confirm(id: string): Promise<void>;
  retry(id: string, jobId: string): Promise<void>;
  prebill(id: string): void;
  reopen(id: string): void;
  transfer(id: string, target: string, merge: boolean): void;
  cancelSent(
    id: string,
    lineId: string,
    reason: string,
    authorization: string,
  ): void;
}
export const RESTAURANT = new InjectionToken<RestaurantPort>("RESTAURANT");
export const total = (lines: Line[]) =>
  lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
