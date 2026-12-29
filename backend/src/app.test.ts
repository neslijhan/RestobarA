import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createApp } from "./app";
import type { TableState, OrderAction } from "../../src/app/core/models";

const add: OrderAction = {
  kind: "add",
  productId: "wings",
  quantity: 2,
  variant: "",
  extra: false,
  note: "",
};
async function start() {
  const app = await createApp();
  await app.listen(0, "127.0.0.1");
  const url = (await app.getUrl()) + "/api/v1/";
  async function call(path: string, body?: object, token = "", status = 200) {
    const response = await fetch(url + path, {
      method: body ? "POST" : "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    assert.equal(response.status, status, JSON.stringify(data));
    return data;
  }
  async function login(username = "carlos") {
    const session = await call("session", {
      company: "empresa-a",
      username,
      password: "demo",
    });
    const table = (id: string) =>
      call("tables/" + id, undefined, session.token) as Promise<TableState>;
    const update = (
      id: string,
      version: number,
      action: OrderAction,
      status = 200,
    ) =>
      call(
        "tables/" + id + "/order",
        { version, action },
        session.token,
        status,
      ) as Promise<TableState>;
    return { table, update, token: session.token };
  }
  return { app, login, call, url };
}

test("API local: asignaciones, concurrencia, cancelación y persistencia de la precuenta", async () => {
  const dir = mkdtempSync(join(tmpdir(), "restobar-test-"));
  process.env.RESTOBAR_DB = join(dir, "test.sqlite");
  let server = await start();
  try {
    await server.call("tables", undefined, "", 401);
    await server.call(
      "session",
      { company: "otra", username: "carlos", password: "demo" },
      "",
      401,
    );
    const waiter = await server.login();
    const other = await server.login("andrea");
    await server.call("tables/M01", undefined, other.token, 404);
    await other.update("M01", 1, add, 409);
    const initial = await waiter.table("M01");
    assert.equal(initial.table.status, "Libre");
    assert.equal(initial.account, null);
    await waiter.update("M01", 1, { ...add, quantity: 100 }, 400);
    await waiter.update("M01", 1, { ...add, productId: "steak" }, 409);
    const first = await waiter.update("M01", 1, add);
    assert.equal(first.table.status, "Ocupada");
    await waiter.update("M01", 2, { kind: "prebill" }, 409);
    const requests = await Promise.all(
      [1, 2].map(() =>
        fetch(server.url + "tables/M01/order", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + waiter.token,
          },
          body: JSON.stringify({ version: 2, action: { kind: "confirm" } }),
        }),
      ),
    );
    assert.deepEqual(requests.map((r) => r.status).sort(), [200, 409]);
    assert.equal((await waiter.table("M01")).account?.rounds.length, 1);
    const second = await waiter.update("M01", 3, {
      ...add,
      productId: "beer",
      quantity: 1,
    });
    const line = second.account?.draft[0];
    assert.ok(line);
    await waiter.update("M01", 4, {
      kind: "quantity",
      lineId: line.id,
      delta: -1,
    });
    await waiter.update("M01", 5, { kind: "cancel" }, 409);
    const prebill = await waiter.update("M01", 5, { kind: "prebill" });
    assert.equal(prebill.table.status, "Por cobrar");
    assert.equal(prebill.account?.rounds[0].lines[0].price, 2800);
    assert.equal(prebill.account?.rounds[0].lines[0].quantity, 2);
    await waiter.update("M01", 6, add, 409);
    const opened = await waiter.update("M03", 1, { ...add, quantity: 1 });
    const draft = opened.account?.draft[0];
    assert.ok(draft);
    const empty = await waiter.update("M03", 2, {
      kind: "quantity",
      lineId: draft.id,
      delta: -1,
    });
    assert.equal(empty.table.status, "Ocupada");
    await waiter.update("M03", 3, add);
    await waiter.update("M03", 4, { kind: "confirm" });
    await waiter.update("M03", 3, { kind: "cancel" }, 409);
    assert.equal((await waiter.table("M03")).account?.rounds.length, 1);
    await server.app.close();
    server = await start();
    const restored = await server.login();
    assert.deepEqual(await restored.table("M01"), prebill);
    const reopened = await restored.update("M01", 6, { kind: "reopen" });
    assert.equal(reopened.table.status, "Ocupada");
    assert.equal(reopened.account?.rounds.length, 1);
  } finally {
    await server.app.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
