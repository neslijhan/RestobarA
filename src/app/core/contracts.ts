import { InjectionToken, Signal } from "@angular/core";
export * from "./models";
import type { Table, Account, Product, OrderAction, Line } from "./models";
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
  load(): Promise<void>;
  refresh(id: string): Promise<Table>;
  submit(id: string, action: OrderAction): Promise<void>;
}
export const RESTAURANT = new InjectionToken<RestaurantPort>("RESTAURANT");
export const total = (lines: Line[]) =>
  lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
