import { test, expect } from "@playwright/test";
test("mozo abre mesa, configura producto, confirma ronda y solicita precuenta", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.getByLabel("Usuario", { exact: true }).fill("carlos");
  await page.getByLabel("Contraseña", { exact: true }).fill("demo");
  await page
    .getByRole("button", { name: "Iniciar sesión", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Salones y mesas" }),
  ).toBeVisible();
  await page.screenshot({
    path: `test-results/${info.project.name}-tables.png`,
    fullPage: true,
  });
  await page
    .locator("rb-table-card")
    .filter({
      has: page.getByRole("heading", { name: "Mesa 01", exact: true }),
    })
    .getByRole("button")
    .click();
  await page.getByRole("button", { name: "Abrir y tomar pedido" }).click();
  await expect(
    page.getByRole("heading", { name: "Nuestra carta" }),
  ).toBeVisible();
  await page.screenshot({
    path: `test-results/${info.project.name}-catalog.png`,
    fullPage: true,
  });
  await page
    .getByRole("button", {
      name: "Agregar Hamburguesa de la casa",
      exact: true,
    })
    .click();
  await page.getByRole("button", { name: /Agregar al pedido/ }).click();
  await expect(page.getByRole("alert")).toContainText("Selecciona el término");
  await page.getByLabel("Término de la carne").selectOption("Bien cocida");
  await page.getByRole("button", { name: /Agregar al pedido/ }).click();
  if (info.project.name === "mobile")
    await page.getByRole("button", { name: /Ver pedido ·/ }).click();
  await page.getByRole("button", { name: "Revisar y enviar comanda" }).click();
  await page
    .getByRole("button", { name: "Confirmar comanda simulada" })
    .click();
  await expect(
    page.getByText("Cocina · Enviada (simulada)", { exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Ver precuenta", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Solicitar a caja (simulado)" })
    .click();
  await expect(page.getByText("Por cerrar", { exact: true })).toBeVisible();
  await expect(page.locator("ion-modal")).not.toBeVisible();
  await page.screenshot({
    path: `test-results/${info.project.name}-account.png`,
    fullPage: true,
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  expect(errors).toEqual([]);
});
