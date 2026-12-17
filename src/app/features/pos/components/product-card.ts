import { Component, input, output } from "@angular/core";
import { CurrencyPipe } from "@angular/common";
import { Product } from "../../../core/contracts";
import { Icon } from "../../../shared/ui/icon";
@Component({
  selector: "rb-product-card",
  imports: [CurrencyPipe, Icon],
  template: `<article class="product-card">
    <div class="product-image" [class.unavailable]="!product().available">
      <img
        [src]="'/assets/images/' + product().image + '.jpg'"
        alt=""
        loading="lazy"
      />
      @if (!product().available) {
        <span class="badge">Agotado</span>
      }
      <span class="station-label">{{ product().station }}</span>
    </div>
    <div class="product-body">
      <small>{{ product().category }}</small>
      <h3>{{ product().name }}</h3>
      <p>{{ product().description }}</p>
      <div class="flex-between">
        <strong>{{
          product().price / 100 | currency: "PEN" : "S/ "
        }}</strong><button
          class="add-button"
          [disabled]="!product().available"
          [attr.aria-label]="'Agregar ' + product().name"
          (click)="select.emit(product())"
        >
          <rb-icon name="add-outline" />
        </button>
      </div>
    </div>
  </article>`,
})
export class ProductCard {
  product = input.required<Product>();
  select = output<Product>();
}
