import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import type { TableState, OrderAction, Table } from "../../src/app/core/models";
import { applyOrder, Conflict } from "./order";

export interface User {
  tenant: string;
  name: string;
}
export class Store {
  private readonly db: DatabaseSync;
  constructor(path: string) {
    if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
    this.db = new DatabaseSync(path);
    this.db.exec(`CREATE TABLE IF NOT EXISTS tables (
 tenant TEXT NOT NULL, waiter TEXT NOT NULL, code TEXT NOT NULL, version INTEGER NOT NULL, state TEXT NOT NULL,
 PRIMARY KEY(tenant,code));
 CREATE TABLE IF NOT EXISTS cancellations(tenant TEXT, code TEXT, version INTEGER, history TEXT, cancelled_at TEXT, PRIMARY KEY(tenant,code,version));`);
    this.seed();
  }
  close() {
    this.db.close();
  }
  private seed() {
    const insert = this.db.prepare(
      "INSERT OR IGNORE INTO tables VALUES(?,?,?,1,?)",
    );
    for (let i = 0; i < 20; i++) {
      const table: Table = {
        id: "M" + String(i + 1).padStart(2, "0"),
        tenantId: "empresa-a",
        branchId: "centro",
        zone: ["Principal", "Terraza", "VIP", "Barra"][Math.floor(i / 5)],
        capacity: i % 3 === 0 ? 6 : 4,
        status: "Libre",
        waiter: i % 2 ? "Andrea" : "Carlos",
      };
      insert.run(
        table.tenantId,
        table.waiter ?? "",
        table.id,
        JSON.stringify({ table, account: null }),
      );
    }
  }
  private read(row: { [key: string]: unknown }): TableState {
    const state: Pick<TableState, "table" | "account"> = JSON.parse(
      String(row.state),
    );
    return { ...state, version: Number(row.version) };
  }
  list(user: User) {
    return this.db
      .prepare(
        "SELECT state,version FROM tables WHERE tenant=? AND waiter=? ORDER BY code",
      )
      .all(user.tenant, user.name)
      .map((row) => this.read(row));
  }
  get(user: User, id: string) {
    const row = this.db
      .prepare(
        "SELECT state,version FROM tables WHERE tenant=? AND waiter=? AND code=?",
      )
      .get(user.tenant, user.name, id);
    return row ? this.read(row) : null;
  }
  update(user: User, id: string, version: number, action: OrderAction) {
    this.db.exec("BEGIN IMMEDIATE");
    try {
      const state = this.get(user, id);
      if (!state || state.version !== version)
        throw new Conflict("La mesa cambió. Revisa el pedido actualizado.");
      const previous = state.account;
      applyOrder(state, action);
      if (action.kind === "cancel" && previous)
        this.db
          .prepare("INSERT INTO cancellations VALUES(?,?,?,?,?)")
          .run(
            user.tenant,
            id,
            version,
            JSON.stringify(previous.history),
            new Date().toISOString(),
          );
      state.version++;
      this.db
        .prepare(
          "UPDATE tables SET state=?,version=? WHERE tenant=? AND code=?",
        )
        .run(
          JSON.stringify({ table: state.table, account: state.account }),
          state.version,
          user.tenant,
          id,
        );
      this.db.exec("COMMIT");
      return state;
    } catch (error) {
      this.db.exec("ROLLBACK");
      throw error;
    }
  }
}
