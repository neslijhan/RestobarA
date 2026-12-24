import {
  Component,
  computed,
  HostListener,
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
  Scenario,
  Table,
  total,
} from "../../core/contracts";
import { Session } from "../../core/session";
import { Icon } from "../../shared/ui/icon";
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
  recoverable = computed(() =>
    ["Sin conexión", "Error de carga"].includes(this.data.scenario()),
  );
  canDismiss = () => !this.busy() || !this.modal();
  @HostListener("window:resize")
  resize() {
    this.compact.set(window.innerWidth < 768);
  }
  review() {
    this.mobileOrder.set(false);
    this.show("confirm");
  }
  recoverOrder() {
    if (this.busy()) return;
    this.loadError.set("");
    this.data.setScenario("Normal");
    this.modalError.set("");
    void this.confirm();
  }
  opening = signal<Table | null>(null);
  product = signal<Product | null>(null);
  editId?: string;
  guests = 2;
  reference = "";
  variant = "";
  extra = false;
  note = "";
  quantity = 1;
  target = "";
  reason = "";
  authorization = "";
  merge = false;
  zones = ["Todos", "Principal", "Terraza", "VIP", "Barra"];
  statuses = [
    "Todos",
    "Libre",
    "Ocupada",
    "Por cobrar",
    "Limpieza",
    "Bloqueada",
  ];
  scenarios: Scenario[] = [
    "Normal",
    "Catálogo vacío",
    "Error de carga",
    "Impresión parcial",
    "Impresión incierta",
    "Sin conexión",
    "Permiso denegado",
  ];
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
    this.data.scenario() === "Catálogo vacío"
      ? []
      : this.data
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
      this.modalError.set(
        e instanceof Error ? e.message : "No pudimos completar la operación.",
      );
      this.message.set(
        e instanceof Error ? e.message : "No pudimos completar la operación.",
      );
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
  }
  select(t: Table) {
    if (this.busy()) return;
    if (["Limpieza", "Bloqueada"].includes(t.status)) return;
    if (t.status === "Libre") {
      this.opening.set(t);
      this.guests = 2;
      this.reference = "";
      this.show("open");
    } else {
      this.selectedId.set(t.id);
      this.view.set("account");
      this.query.set("");
    }
  }
  show(name: string) {
    if (this.busy()) return;
    this.modalError.set("");
    this.modal.set(name);
  }
  close() {
    if (!this.busy()) this.modal.set("");
  }
  async open() {
    const table = this.opening();
    if (!table) return;
    await this.run(async () => {
      await this.data.open(
        table.id,
        this.guests,
        this.reference,
        this.session.user() || "Carlos",
      );
      this.selectedId.set(table.id);
      this.view.set("catalog");
      this.query.set("");
      this.category.set("Todos");
      this.modal.set("");
    }, "Mesa abierta. ¡A tomar el pedido!");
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
    void this.run(() => {
      this.data.add(
        this.selectedId(),
        product,
        this.quantity,
        this.variant,
        this.extra,
        this.note,
        this.editId,
      );
      this.modal.set("");
    }, "Producto agregado al pedido.");
  }
  change(l: Line, delta: number) {
    void this.run(() => this.data.quantity(this.selectedId(), l.id, delta));
  }
  async confirm() {
    const tableId = this.selectedId();
    await this.run(async () => {
      await this.data.confirm(tableId);
      this.modal.set("");
      this.mobileOrder.set(false);
      this.view.set("account");
    }, "Ronda guardada. Revisa los trabajos de impresión simulada.");
  }
  prebill() {
    void this.run(() => {
      this.data.prebill(this.selectedId());
      this.modal.set("");
      this.view.set("account");
    }, "Precuenta solicitada a caja (simulada).");
  }
  move() {
    void this.run(() => {
      this.data.transfer(this.selectedId(), this.target, this.merge);
      this.selectedId.set(this.target);
      this.modal.set("");
    }, "Cuenta actualizada con historial conservado.");
  }
  cancelLine = "";
  cancel(l: Line) {
    this.cancelLine = l.id;
    this.reason = "";
    this.authorization = "";
    this.show("cancel");
  }
  cancelSent() {
    void this.run(() => {
      this.data.cancelSent(
        this.selectedId(),
        this.cancelLine,
        this.reason,
        this.authorization,
      );
      this.modal.set("");
    }, "Anulación y aviso a estación simulados.");
  }
  runRetry(id: string) {
    void this.run(
      () => this.data.retry(this.selectedId(), id),
      "Reintento enviado (simulado).",
    );
  }
  reopen() {
    void this.run(
      () => this.data.reopen(this.selectedId()),
      "Atención reabierta.",
    );
  }
  async logout() {
    this.session.logout();
    this.modal.set("");
    await this.router.navigateByUrl("/login");
  }
  theme() {
    this.dark.update((v) => !v);
    document.documentElement.classList.toggle("dark", this.dark());
  }
  scenario(value: Scenario) {
    this.data.setScenario(value);
    void this.load();
  }
  reset() {
    void this.run(() => {
      this.data.reset();
      this.selectedId.set("");
      this.goTables();
      void this.load();
    }, "Escenario reiniciado.");
  }
}
