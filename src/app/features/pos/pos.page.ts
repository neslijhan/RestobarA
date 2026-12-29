import {
  Component,
  computed,
  HostListener,
  DestroyRef,
  inject,
  signal,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { IonContent, IonModal } from "@ionic/angular/standalone";
import {
  RESTAURANT,
  Line,
  Product,
  OrderAction,
  Table,
  total,
} from "../../core/contracts";
import { Session } from "../../core/session";
import { Icon } from "../../shared/ui/icon";
import { ConfirmDialog } from "../../shared/ui/confirm-dialog";
import { TableCard } from "./components/table-card";
import { ProductCard } from "./components/product-card";
@Component({
  selector: "rb-pos",
  imports: [
    IonContent,
    IonModal,
    FormsModule,
    NgTemplateOutlet,
    Icon,
    TableCard,
    ConfirmDialog,
    ProductCard,
  ],
  templateUrl: "./pos.page.html",
})
export class PosPage {
  readonly data = inject(RESTAURANT);
  readonly session = inject(Session);
  private router = inject(Router);
  view = signal<"tables" | "catalog" | "account" | "profile">("tables");
  mine = signal(false);
  zone = signal("Todos");
  status = signal("Todos");
  query = signal("");
  category = signal("Todos");
  layout = signal("grid");
  selectedId = signal("");
  busy = signal(false);
  loading = signal(true);
  loadError = signal("");
  message = signal("");
  modal = signal("");
  modalError = signal("");
  dark = signal(false);
  mobileOrder = signal(false);
  compact = signal(window.innerWidth < 768);
  canDismiss = () => !this.busy() || !this.modal();
  @HostListener("window:resize")
  resize() {
    this.compact.set(window.innerWidth < 768);
  }
  review() {
    this.mobileOrder.set(false);
    this.show("confirm");
  }
  product = signal<Product | null>(null);
  editId?: string;
  variant = "";
  extra = false;
  note = "";
  quantity = 1;
  zones = ["Todos", "Principal", "Terraza", "VIP", "Barra"];
  statuses = ["Todos", "Libre", "Ocupada", "Por cobrar"];
  table = computed(() =>
    this.data.tables().find((t) => t.id === this.selectedId()),
  );
  account = computed(() =>
    this.data.accounts().find((a) => a.tableId === this.selectedId()),
  );
  draftTotal = computed(() => total(this.account()?.draft || []));
  sentTotal = computed(() =>
    total(this.account()?.rounds.flatMap((r) => r.lines) || []),
  );
  draftCount = computed(() =>
    (this.account()?.draft || []).reduce((n, l) => n + l.quantity, 0),
  );
  tables = computed(() =>
    this.data
      .tables()
      .filter(
        (t) =>
          (this.zone() === "Todos" || t.zone === this.zone()) &&
          (this.status() === "Todos" || t.status === this.status()) &&
          (!this.mine() ||
            (t.waiter === this.session.user() &&
              ["Ocupada", "Por cobrar"].includes(t.status))) &&
          `mesa ${t.id} ${t.id.slice(1)}`
            .toLowerCase()
            .includes(this.query().toLowerCase()),
      ),
  );
  categories = computed(() => [
    "Todos",
    ...new Set(this.data.products().map((p) => p.category)),
  ]);
  products = computed(() =>
    this.data
      .products()
      .filter(
        (p) =>
          (this.category() === "Todos" || p.category === this.category()) &&
          `${p.name} ${p.description}`
            .toLowerCase()
            .includes(this.query().toLowerCase()),
      ),
  );
  constructor() {
    void this.load();
    const timer = window.setInterval(() => this.refreshTables(), 300000);
    inject(DestroyRef).onDestroy(() => window.clearInterval(timer));
  }
  @HostListener("document:visibilitychange")
  refreshTables() {
    if (
      !document.hidden &&
      this.view() === "tables" &&
      !this.busy() &&
      !this.loading()
    )
      void this.load();
  }
  money(value: number) {
    return new Intl.NumberFormat("es-PE", {
      style: "currency",
      currency: "PEN",
    }).format(value / 100);
  }
  myCount() {
    return this.data
      .tables()
      .filter(
        (t) =>
          t.waiter === this.session.user() &&
          ["Ocupada", "Por cobrar"].includes(t.status),
      ).length;
  }
  count(status: string) {
    return this.data.tables().filter((t) => t.status === status).length;
  }
  consumption(id: string) {
    const a = this.data.accounts().find((a) => a.tableId === id);
    return total(a?.rounds.flatMap((r) => r.lines) || []);
  }
  async load() {
    this.loading.set(true);
    this.loadError.set("");
    try {
      await this.data.load();
    } catch (e) {
      this.loadError.set(
        e instanceof Error ? e.message : "No pudimos completar la operación.",
      );
    } finally {
      this.loading.set(false);
    }
  }
  async run(action: () => void | Promise<void>, success = "") {
    if (this.busy()) return;
    this.busy.set(true);
    this.modalError.set("");
    try {
      await action();
      if (success) this.message.set(success);
    } catch (e) {
      const message =
        e instanceof Error ? e.message : "No pudimos completar la operación.";
      if (this.modal()) this.modalError.set(message);
      else this.message.set(message);
    } finally {
      this.busy.set(false);
    }
  }
  goTables(mine = false) {
    if (this.busy()) return;
    this.view.set("tables");
    this.mine.set(mine);
    this.status.set("Todos");
    this.zone.set("Todos");
    this.query.set("");
    this.mobileOrder.set(false);
    this.refreshTables();
  }
  select(t: Table) {
    void this.run(async () => {
      const table = await this.data.refresh(t.id);
      this.selectedId.set(table.id);
      this.view.set(table.status === "Libre" ? "catalog" : "account");
      this.query.set("");
      this.category.set("Todos");
      this.message.set("");
    });
  }
  show(name: string) {
    if (this.busy()) return;
    this.modalError.set("");
    this.modal.set(name);
  }
  close() {
    if (!this.busy()) this.modal.set("");
  }
  choose(p: Product, line?: Line) {
    if (this.busy() || !p.available) return;
    this.product.set(p);
    this.variant = line?.configuration.split(" · ")[0] || "";
    this.extra = line?.configuration.includes("Extra queso") || false;
    this.note = line?.note || "";
    this.quantity = line?.quantity || 1;
    this.editId = line?.id;
    this.show("product");
  }
  edit(l: Line) {
    const p = this.data.products().find((p) => p.id === l.productId);
    if (p) this.choose(p, l);
  }
  add() {
    const product = this.product();
    if (!product) return;
    void this.run(async () => {
      await this.submit({
        kind: "add",
        productId: product.id,
        quantity: this.quantity,
        variant: this.variant,
        extra: this.extra,
        note: this.note,
        editId: this.editId,
      });
      this.modal.set("");
    }, "Producto agregado al pedido.");
  }
  private async submit(action: OrderAction) {
    const id = this.selectedId();
    try {
      await this.data.submit(id, action);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.startsWith("La mesa cambió")
      ) {
        const table = await this.data.refresh(id);
        this.modal.set("");
        this.mobileOrder.set(false);
        this.view.set(table.status === "Libre" ? "catalog" : "account");
      }
      throw error;
    }
  }
  change(l: Line, delta: number) {
    void this.run(() => this.submit({ kind: "quantity", lineId: l.id, delta }));
  }
  confirm() {
    void this.run(async () => {
      await this.submit({ kind: "confirm" });
      this.modal.set("");
      this.mobileOrder.set(false);
      this.view.set("account");
    }, "Comanda registrada.");
  }
  prebill() {
    void this.run(async () => {
      await this.submit({ kind: "prebill" });
      this.modal.set("");
      this.view.set("account");
    }, "Precuenta solicitada.");
  }
  reopen() {
    void this.run(() => this.submit({ kind: "reopen" }), "Atención reabierta.");
  }
  canCancel = computed(
    () =>
      this.account()?.status === "Abierta" &&
      !this.account()?.draft.length &&
      !this.account()?.rounds.length,
  );
  cancelAttention() {
    void this.run(async () => {
      await this.submit({ kind: "cancel" });
      this.modal.set("");
      this.selectedId.set("");
      this.view.set("tables");
    }, "Atención cancelada. Mesa libre.");
  }
  async logout() {
    if (this.busy()) return;
    this.busy.set(true);
    try {
      await this.session.logout();
    } catch {
      this.message.set("Sesión cerrada en este dispositivo.");
    } finally {
      this.busy.set(false);
      this.modal.set("");
      await this.router.navigateByUrl("/login");
    }
  }
  theme() {
    this.dark.update((v) => !v);
    document.documentElement.classList.toggle("dark", this.dark());
  }
}
