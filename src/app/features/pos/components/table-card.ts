import { Component, input, output } from "@angular/core";
import { CurrencyPipe } from "@angular/common";
import { Table } from "../../../core/contracts";
import { Icon } from "../../../shared/ui/icon";
@Component({
  selector: "rb-table-card",
  imports: [Icon, CurrencyPipe],
  template: `<button
    class="table-card"
    [attr.data-status]="table().status"
    (click)="select.emit(table())"
    [disabled]="table().status === 'Bloqueada' || table().status === 'Limpieza'"
  >
    <div class="flex-between">
      <span class="badge" [attr.data-status]="table().status"
        >{{ table().status === "Libre" ? "✓" : "◷" }} {{ table().status }}</span
      ><span class="muted capacity"
        ><rb-icon name="people-outline" />{{ table().capacity }}</span
      >
    </div>
    <div class="table-symbol"><rb-icon name="restaurant-outline" /></div>
    <h3>Mesa {{ table().id.slice(1) }}</h3>
    <p>
      {{
        table().status === "Libre"
          ? "Lista para recibir"
          : table().waiter || "No disponible"
      }}
    </p>
    <div class="table-footer">
      <strong>{{
        consumption() ? (consumption() / 100 | currency: "PEN" : "S/ ") : "—"
      }}</strong><span
        >{{ table().status === "Libre" ? "Tomar pedido" : "Ver cuenta" }}
        <rb-icon name="chevron-forward-outline"
      /></span>
    </div>
  </button>`,
})
export class TableCard {
  table = input.required<Table>();
  consumption = input(0);
  select = output<Table>();
}
