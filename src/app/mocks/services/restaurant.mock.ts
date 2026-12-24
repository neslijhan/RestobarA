import { Injectable, signal } from "@angular/core";
import {
  Account,
  Product,
  Line,
  PrintJob,
  RestaurantPort,
  Scenario,
  Table,
} from "../../core/contracts";
import { fixtures } from "../fixtures/restaurant";
@Injectable()
export class RestaurantMock implements RestaurantPort {
  readonly tables = signal<Table[]>([]);
  readonly products = signal<Product[]>([]);
  readonly accounts = signal<Account[]>([]);
  readonly scenario = signal<Scenario>("Normal");
  private pending = new Set<string>();
  constructor() {
    this.reset();
  }
  reset() {
    if (this.pending.size)
      throw new Error("Espera a que termine la operación.");
    const f = fixtures();
    this.tables.set(f.tables);
    this.products.set(f.products);
    this.accounts.set(f.accounts);
    this.scenario.set("Normal");
  }
  setScenario(s: Scenario) {
    this.scenario.set(s);
  }
  async load() {
    await this.delay();
  }
  private async delay() {
    await new Promise((r) => setTimeout(r, 300));
    if (["Error de carga", "Sin conexión"].includes(this.scenario()))
      throw new Error(
        this.scenario() === "Sin conexión"
          ? "Sin conexión simulada. Tu borrador sigue en memoria."
          : "No pudimos cargar los datos. Vuelve a intentar.",
      );
  }
  private account(id: string) {
    const a = this.accounts().find((a) => a.tableId === id);
    if (!a) throw new Error("Abre la mesa primero.");
    return a;
  }
  private ensureIdle(id: string) {
    if (this.pending.has(id))
      throw new Error("Espera a que termine la confirmación.");
  }
  private editableAccount(id: string) {
    this.ensureIdle(id);
    return this.openAccount(id);
  }
  private openAccount(id: string) {
    const account = this.account(id);
    if (account.status !== "Abierta")
      throw new Error("Reabre la atención para agregar otra ronda.");
    return account;
  }
  private availableProduct(id: string) {
    const product = this.products().find((item) => item.id === id);
    if (!product?.available) throw new Error("Producto no disponible.");
    return product;
  }
  private validateQuantity(quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99)
      throw new Error("La cantidad debe ser un entero entre 1 y 99.");
  }
  private publish() {
    this.accounts.update((a) => structuredClone(a));
    this.tables.update((t) => structuredClone(t));
  }
  async open(id: string, guests: number, reference: string, waiter = "Carlos") {
    await this.delay();
    const t = this.tables().find((t) => t.id === id);
    if (!t || t.status !== "Libre")
      throw new Error("Esta mesa no está disponible.");
    if (!Number.isInteger(guests) || guests < 1 || guests > t.capacity)
      throw new Error("Revisa la capacidad de la mesa.");
    t.status = "Ocupada";
    t.guests = guests;
    t.reference = reference;
    t.waiter = waiter;
    this.accounts.update((a) => [
      ...a,
      {
        tableId: id,
        draft: [],
        rounds: [],
        status: "Abierta",
        history: ["Cuenta abierta"],
      },
    ]);
    this.publish();
  }
  add(
    id: string,
    product: Product,
    quantity: number,
    variant: string,
    extra: boolean,
    note: string,
    editId?: string,
  ) {
    const a = this.editableAccount(id);
    const p = this.availableProduct(product.id);
    this.validateQuantity(quantity);
    if (p.variants && !p.variants.includes(variant))
      throw new Error("Selecciona el término de la carne.");
    const line = {
      id: editId || crypto.randomUUID(),
      productId: p.id,
      name: p.name,
      quantity,
      price: p.price + (extra ? 400 : 0),
      configuration: [variant, extra ? "Extra queso (+ S/ 4.00)" : ""]
        .filter(Boolean)
        .join(" · "),
      note,
      station: p.station,
    };
    const index = a.draft.findIndex((l) => l.id === editId);
    if (index >= 0) a.draft[index] = line;
    else a.draft.push(line);
    this.publish();
  }
  quantity(id: string, lineId: string, delta: number) {
    const a = this.editableAccount(id);
    const l = a.draft.find((l) => l.id === lineId);
    if (!l) throw new Error("Los productos enviados requieren autorización.");
    if (!Number.isInteger(delta)) throw new Error("Cantidad inválida.");
    const quantity = l.quantity + delta;
    if (quantity !== 0) this.validateQuantity(quantity);
    if (delta > 0) this.availableProduct(l.productId);
    l.quantity = quantity;
    a.draft = a.draft.filter((l) => l.quantity > 0);
    this.publish();
  }
  async confirm(id: string) {
    if (this.pending.has(id)) return;
    this.pending.add(id);
    try {
      await this.delay();
      const a = this.openAccount(id);
      this.validateDraft(a.draft);
      const lines = structuredClone(a.draft);
      a.rounds.push({
        id: crypto.randomUUID(),
        lines,
        time: new Date().toLocaleTimeString("es-PE", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        jobs: this.printJobs(lines),
      });
      a.draft = [];
      a.history.push("Nueva ronda confirmada");
      this.publish();
    } finally {
      this.pending.delete(id);
    }
  }
  private validateDraft(lines: Line[]) {
    if (!lines.length) throw new Error("Agrega productos antes de confirmar.");
    for (const line of lines) {
      this.availableProduct(line.productId);
      this.validateQuantity(line.quantity);
    }
  }
  private printJobs(lines: Line[]): PrintJob[] {
    return [...new Set(lines.map((line) => line.station))].map(
      (station, i) => ({
        id: crypto.randomUUID(),
        station,
        copy: false,
        status: this.printStatus(i),
      }),
    );
  }
  private printStatus(index: number): PrintJob["status"] {
    if (this.scenario() === "Impresión incierta") return "Incierta";
    if (this.scenario() === "Impresión parcial" && index === 0) return "Error";
    return "Enviada (simulada)";
  }
  async retry(id: string, jobId: string) {
    await this.delay();
    const job = this.account(id)
      .rounds.flatMap((r) => r.jobs)
      .find((j) => j.id === jobId);
    if (!job || job.status === "Enviada (simulada)") return;
    job.status = "Enviada (simulada)";
    this.account(id).history.push(`Reintento simulado · ${job.station}`);
    this.publish();
  }
  prebill(id: string) {
    const a = this.editableAccount(id);
    if (a.draft.length)
      throw new Error(
        "Confirma o retira los productos pendientes antes de solicitar la precuenta.",
      );
    if (!a.rounds.length)
      throw new Error("La cuenta todavía no tiene consumo.");
    a.status = "Por cerrar";
    this.tables().find((t) => t.id === id)!.status = "Por cobrar";
    a.history.push("Precuenta solicitada a caja (simulada)");
    this.publish();
  }
  reopen(id: string) {
    this.account(id).status = "Abierta";
    this.tables().find((t) => t.id === id)!.status = "Ocupada";
    this.account(id).history.push("Atención reabierta");
    this.publish();
  }
  transfer(id: string, target: string, merge: boolean) {
    this.ensureIdle(id);
    this.ensureIdle(target);
    const source = this.tables().find((t) => t.id === id)!;
    const dest = this.tables().find((t) => t.id === target);
    if (
      !dest ||
      target === id ||
      (merge ? dest.status !== "Ocupada" : dest.status !== "Libre")
    )
      throw new Error("Selecciona una mesa de destino válida.");
    const a = this.account(id);
    if (merge) {
      const b = this.account(target);
      b.draft.push(...a.draft);
      b.rounds.push(...a.rounds);
      b.history.push(...a.history, `Unión desde ${id}`);
      this.accounts.update((all) => all.filter((x) => x !== a));
    } else {
      a.tableId = target;
      a.history.push(`Traslado desde ${id}`);
    }
    dest.status = a.status === "Por cerrar" ? "Por cobrar" : "Ocupada";
    dest.waiter = source.waiter;
    dest.guests = source.guests;
    source.status = "Libre";
    source.guests = undefined;
    this.publish();
  }
  cancelSent(
    id: string,
    lineId: string,
    reason: string,
    authorization: string,
  ) {
    if (
      this.scenario() === "Permiso denegado" ||
      authorization !== "SUPERVISOR" ||
      !reason.trim()
    )
      throw new Error("Se requiere motivo y autorización simulada SUPERVISOR.");
    const a = this.account(id);
    const line = a.rounds.flatMap((r) => r.lines).find((l) => l.id === lineId);
    if (!line) return;
    if (a.history.some((h) => h.includes(`Anulación ${lineId}`)))
      throw new Error("Este producto ya fue anulado.");
    a.rounds.push({
      id: crypto.randomUUID(),
      time: new Date().toLocaleTimeString("es-PE"),
      lines: [
        {
          ...line,
          id: crypto.randomUUID(),
          price: -line.price,
          name: `Anulación · ${line.name}`,
        },
      ],
      jobs: [
        {
          id: crypto.randomUUID(),
          station: line.station,
          status: "Enviada (simulada)",
          copy: false,
        },
      ],
    });
    a.history.push(`Anulación ${lineId} · ${reason} · supervisor demo`);
    this.publish();
  }
}
