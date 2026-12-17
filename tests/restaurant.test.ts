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
