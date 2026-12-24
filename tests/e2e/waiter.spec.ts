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
  await expect(page.locator("ion-modal:visible")).toHaveCount(0);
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

async function login(page: import("@playwright/test").Page) {
  await page.goto("/");
  await page.getByLabel("Usuario", { exact: true }).fill("carlos");
  await page.getByLabel("Contraseña", { exact: true }).fill("demo");
  await page
    .getByRole("button", { name: "Iniciar sesión", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Salones y mesas" }),
  ).toBeVisible();
}

function firstTable(page: import("@playwright/test").Page) {
  return page.locator("rb-table-card").filter({
    has: page.getByRole("heading", { name: "Mesa 01", exact: true }),
  });
}

async function orderPanel(
  page: import("@playwright/test").Page,
  mobile: boolean,
) {
  if (mobile) {
    await page.getByRole("button", { name: /Ver pedido ·/ }).click();
    await expect(
      page.getByRole("dialog", { name: "Pedido actual", exact: true }),
    ).toBeVisible();
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(
        () => document.activeElement?.closest("ion-modal") !== null,
      ),
    ).toBe(true);
  }
  return mobile
    ? page.locator("ion-modal:visible")
    : page.locator(".order-panel");
}

test("primer pedido valida, cambia cantidades, vuelve a mesas y recupera un fallo sin duplicar", async ({
  page,
}, info) => {
  const mobile = info.project.name === "mobile";
  await login(page);
  await page.getByLabel("Estado de mesa").selectOption("Libre");
  await firstTable(page).getByRole("button").click();
  await expect(
    page.getByRole("dialog", { name: "Operación de mesa" }),
  ).toBeVisible();
  await page.getByLabel("Comensales", { exact: true }).fill("99");
  await page.getByRole("button", { name: "Abrir y tomar pedido" }).click();
  await expect(page.getByRole("alert")).toContainText("capacidad");
  await page.getByLabel("Comensales", { exact: true }).fill("3");
  await page.getByRole("button", { name: "Abrir y tomar pedido" }).dblclick();
  await expect(
    page.getByRole("heading", { name: "Nuestra carta" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Agregar Lomo saltado" }),
  ).toBeDisabled();
  const empty = await orderPanel(page, mobile);
  await expect(
    empty.getByRole("button", { name: "Revisar y enviar comanda" }),
  ).toBeDisabled();
  if (mobile) await page.getByRole("button", { name: "Cerrar pedido" }).click();
  await page
    .getByRole("button", { name: "Agregar Alitas BBQ", exact: true })
    .click();
  await page.getByLabel("Cantidad", { exact: true }).fill("100");
  await page.getByRole("button", { name: /Agregar al pedido/ }).click();
  await expect(page.getByRole("alert")).toContainText("entre 1 y 99");
  await page.getByLabel("Cantidad", { exact: true }).fill("2");
  await page.getByRole("button", { name: /Agregar al pedido/ }).click();
  let panel = await orderPanel(page, mobile);
  await panel.getByRole("button", { name: "Sumar Alitas BBQ" }).click();
  await expect(panel.locator(".quantity strong")).toHaveText("3");
  await panel.getByRole("button", { name: "Restar Alitas BBQ" }).click();
  await expect(panel.locator(".quantity strong")).toHaveText("2");
  if (mobile) await page.getByRole("button", { name: "Cerrar pedido" }).click();
  await page
    .getByText("Laboratorio de escenarios · mock", { exact: true })
    .click();
  await page
    .getByLabel("Escenario", { exact: true })
    .selectOption("Sin conexión");
  panel = await orderPanel(page, mobile);
  await panel.getByRole("button", { name: "Revisar y enviar comanda" }).click();
  await page
    .getByRole("button", { name: "Confirmar comanda simulada" })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "borrador sigue en memoria",
  );
  await expect(page.getByText("2 × Alitas BBQ", { exact: true })).toBeVisible();
  await page
    .getByRole("button", { name: "Restablecer conexión simulada y reintentar" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Consumo de la mesa" }),
  ).toBeVisible();
  await expect(page.locator(".round")).toHaveCount(1);
  await expect(page.locator(".round")).toContainText("2 × Alitas BBQ");
  await page
    .getByRole("button", { name: "Volver a mesas", exact: true })
    .click();
  await expect(firstTable(page)).toContainText("Ocupada");
  await expect(firstTable(page)).toContainText("56.00");
  await firstTable(page).getByRole("button").click();
  await expect(
    page.getByRole("heading", { name: "Consumo de la mesa" }),
  ).toBeVisible();
  await expect(page.locator(".round")).toHaveCount(1);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("el borrador conserva cantidades y total al cambiar entre escritorio y móvil", async ({
  page,
}) => {
  await login(page);
  await firstTable(page).getByRole("button").click();
  await page.getByRole("button", { name: "Abrir y tomar pedido" }).click();
  await page
    .getByRole("button", { name: "Agregar Alitas BBQ", exact: true })
    .click();
  await page.getByLabel("Cantidad", { exact: true }).fill("2");
  await page.getByRole("button", { name: /Agregar al pedido/ }).click();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(page.locator(".order-panel .quantity strong")).toHaveText("2");
  await page.setViewportSize({ width: 390, height: 844 });
  const panel = await orderPanel(page, true);
  await expect(panel.locator(".quantity strong")).toHaveText("2");
  await expect(panel.locator(".total-row")).toContainText("56.00");
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(page.locator("ion-modal:visible")).toHaveCount(0);
  await expect(page.locator(".order-panel .quantity strong")).toHaveText("2");
});
