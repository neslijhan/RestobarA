import { inject, Injectable, signal, computed } from "@angular/core";
import { Session } from "./session";
import type {
  RestaurantPort,
  TableState,
  Product,
  OrderAction,
} from "./contracts";
@Injectable()
export class RestaurantApi implements RestaurantPort {
  private session = inject(Session);
  private states = signal<TableState[]>([]);
  readonly products = signal<Product[]>([]);
  readonly tables = computed(() => this.states().map((s) => s.table));
  readonly accounts = computed(() =>
    this.states().flatMap((s) => (s.account ? [s.account] : [])),
  );
  async load() {
    const current = this.session.user();
    const result = await this.session.request<{
      tables: TableState[];
      products: Product[];
    }>("tables");
    if (current !== this.session.user()) return;
    this.products.set(result.products);
    this.states.update((old) =>
      result.tables.map((next) => {
        const previous = old.find(
          (s) =>
            s.table.id === next.table.id &&
            s.table.waiter === next.table.waiter,
        );
        return previous && previous.version > next.version ? previous : next;
      }),
    );
  }
  private save(next: TableState) {
    this.states.update((old) =>
      old.map((s) =>
        s.table.id === next.table.id && next.version >= s.version ? next : s,
      ),
    );
  }
  async refresh(id: string) {
    const next = await this.session.request<TableState>("tables/" + id);
    this.save(next);
    return this.states().find((s) => s.table.id === id)?.table ?? next.table;
  }
  async submit(id: string, action: OrderAction) {
    const state = this.states().find((s) => s.table.id === id);
    if (!state) throw new Error("Selecciona una mesa.");
    const next = await this.session.request<TableState>(
      "tables/" + id + "/order",
      { version: state.version, action },
    );
    this.save(next);
  }
}
