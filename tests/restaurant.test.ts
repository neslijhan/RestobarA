import "@angular/compiler";
import { test } from "node:test";
import assert from "node:assert/strict";
import { RestaurantMock } from "../src/app/mocks/services/restaurant.mock";
import { total } from "../src/app/core/contracts";
async function opened() {
  const m = new RestaurantMock();
  await m.open("M01", 2, "Test");
  return m;
}
test("opening respects table capacity and status", async () => {
  const m = new RestaurantMock();
  await assert.rejects(m.open("M01", 99, ""));
  await m.open("M01", 2, "");
  await assert.rejects(m.open("M01", 2, ""));
  assert.equal(m.accounts().filter((a) => a.tableId === "M01").length, 1);
});
test("variants and unavailable products are blocked", async () => {
  const m = await opened();
  assert.throws(() => m.add("M01", m.products()[0], 1, "", false, ""));
  assert.throws(() => m.add("M01", m.products().at(-1)!, 1, "", false, ""));
});
test("double confirmation creates one round and separates stations; second round sends only new lines", async () => {
  const m = await opened();
  m.add("M01", m.products()[1], 2, "", false, "");
  m.add("M01", m.products()[3], 1, "", false, "");
  await Promise.all([m.confirm("M01"), m.confirm("M01")]);
  let a = m.accounts().find((a) => a.tableId === "M01")!;
  assert.equal(a.rounds.length, 1);
  assert.equal(a.rounds[0].jobs.length, 2);
  assert.equal(total(a.rounds[0].lines), 7800);
  m.add("M01", m.products()[4], 1, "", false, "");
  await m.confirm("M01");
  a = m.accounts().find((a) => a.tableId === "M01")!;
  assert.equal(a.rounds[1].lines.length, 1);
});
test("printing failure keeps order; retry retains job id", async () => {
  const m = await opened();
  m.setScenario("Impresión parcial");
  m.add("M01", m.products()[1], 1, "", false, "");
  await m.confirm("M01");
  let a = m.accounts().find((a) => a.tableId === "M01")!;
  const id = a.rounds[0].jobs[0].id;
  assert.equal(a.rounds[0].jobs[0].status, "Error");
  assert.equal(a.draft.length, 0);
  await m.retry("M01", id);
  a = m.accounts().find((a) => a.tableId === "M01")!;
  assert.equal(a.rounds[0].jobs[0].id, id);
  assert.equal(a.rounds[0].jobs[0].status, "Enviada (simulada)");
});
test("prebill blocks pending draft; disconnection retains it; reset restores fixtures", async () => {
  const m = await opened();
  m.add("M01", m.products()[1], 1, "", false, "");
  assert.throws(() => m.prebill("M01"));
  m.setScenario("Sin conexión");
  await assert.rejects(m.confirm("M01"));
  assert.equal(m.accounts().find((a) => a.tableId === "M01")!.draft.length, 1);
  m.setScenario("Normal");
  await m.confirm("M01");
  m.prebill("M01");
  assert.equal(m.tables()[0].status, "Por cobrar");
  m.reset();
  assert.equal(m.tables()[0].status, "Libre");
});
test("cancellation needs authorization and preserves original round", async () => {
  const m = await opened();
  m.add("M01", m.products()[1], 1, "", false, "");
  await m.confirm("M01");
  const l = m.accounts().find((a) => a.tableId === "M01")!.rounds[0].lines[0];
  assert.throws(() => m.cancelSent("M01", l.id, "Error", ""));
  m.cancelSent("M01", l.id, "Error", "SUPERVISOR");
  const a = m.accounts().find((a) => a.tableId === "M01")!;
  assert.equal(a.rounds[0].lines[0].price, 2800);
  assert.equal(total(a.rounds.flatMap((r) => r.lines)), 0);
  assert.throws(() => m.cancelSent("M01", l.id, "Error", "SUPERVISOR"));
});

test("concurrent opening creates exactly one account", async () => {
  const m = new RestaurantMock();
  const results = await Promise.allSettled([
    m.open("M01", 3, "Grupo", "Andrea"),
    m.open("M01", 3, "Grupo", "Andrea"),
  ]);
  assert.equal(results.filter((r) => r.status === "fulfilled").length, 1);
  assert.equal(m.accounts().filter((a) => a.tableId === "M01").length, 1);
  const table = m.tables().find((t) => t.id === "M01");
  assert.equal(table?.guests, 3);
  assert.equal(table?.waiter, "Andrea");
});

test("invalid guests leave the table free with no account", async () => {
  const m = new RestaurantMock();
  for (const guests of [0, -1, 1.5, NaN, Infinity, 99]) {
    await assert.rejects(m.open("M01", guests, ""), /capacidad/);
    assert.equal(m.tables()[0].status, "Libre");
    assert.equal(
      m.accounts().some((a) => a.tableId === "M01"),
      false,
    );
  }
});

function current(m: RestaurantMock) {
  const account = m.accounts().find((a) => a.tableId === "M01");
  assert.ok(account);
  return account;
}

test("empty confirmation is rejected and does not create a round", async () => {
  const m = await opened();
  await assert.rejects(m.confirm("M01"), /Agrega productos/);
  assert.equal(current(m).rounds.length, 0);
});

test("catalog is authoritative for availability and prices", async () => {
  const m = await opened();
  const unavailable = m.products().find((p) => !p.available);
  assert.ok(unavailable);
  assert.throws(() =>
    m.add("M01", { ...unavailable, available: true }, 1, "", false, ""),
  );
  const product = m.products()[1];
  m.add("M01", { ...product, price: 1 }, 1, "", false, "");
  assert.equal(current(m).draft[0].price, product.price);
});

test("quantities are integers bounded by 99; zero removes only draft lines", async () => {
  const m = await opened();
  for (const quantity of [0, -1, 1.5, NaN, Infinity, 100]) {
    assert.throws(() => m.add("M01", m.products()[1], quantity, "", false, ""));
  }
  m.add("M01", m.products()[1], 99, "", false, "");
  const id = current(m).draft[0].id;
  for (const delta of [1, 0.5, NaN, -100]) {
    assert.throws(() => m.quantity("M01", id, delta));
    assert.equal(current(m).draft[0].quantity, 99);
  }
  m.quantity("M01", id, -98);
  m.quantity("M01", id, -1);
  assert.equal(current(m).draft.length, 0);
});

test("confirmation locks edits and transfers; failure preserves exact draft and retry creates one round", async () => {
  const m = await opened();
  m.add("M01", m.products()[1], 2, "", false, "Sin salsa");
  const before = structuredClone(current(m).draft);
  m.setScenario("Sin conexión");
  const pending = m.confirm("M01");
  assert.throws(() => m.quantity("M01", before[0].id, 1), /Espera/);
  assert.throws(
    () => m.add("M01", m.products()[2], 1, "", false, ""),
    /Espera/,
  );
  assert.throws(() => m.transfer("M01", "M05", false), /Espera/);
  await assert.rejects(pending, /Sin conexión/);
  assert.deepEqual(current(m).draft, before);
  assert.equal(current(m).rounds.length, 0);
  assert.equal(m.tables()[0].status, "Ocupada");
  m.setScenario("Normal");
  await Promise.all([m.confirm("M01"), m.confirm("M01")]);
  assert.equal(current(m).rounds.length, 1);
  assert.deepEqual(current(m).rounds[0].lines, before);
  assert.equal(current(m).draft.length, 0);
});

test("availability changing before confirmation retains the draft", async () => {
  const m = await opened();
  m.add("M01", m.products()[1], 1, "", false, "");
  m.products.update((products) =>
    products.map((p, i) => (i === 1 ? { ...p, available: false } : p)),
  );
  await assert.rejects(m.confirm("M01"), /no disponible/);
  assert.equal(current(m).draft.length, 1);
  assert.equal(current(m).rounds.length, 0);
});
