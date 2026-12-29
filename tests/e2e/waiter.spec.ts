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
      has: page.getByRole("heading", {
        name: info.project.name === "mobile" ? "Mesa 03" : "Mesa 01",
        exact: true,
      }),
    })
    .getByRole("button")
    .click();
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
  await page.getByRole("button", { name: "Confirmar comanda" }).click();
  await expect(
    page.getByText("Cocina · Enviada (simulada)", { exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Ver precuenta", exact: true })
    .click();
  await page.getByRole("button", { name: "Solicitar precuenta" }).click();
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

function firstTable(page: import("@playwright/test").Page, code: string) {
  return page.locator("rb-table-card").filter({
    has: page.getByRole("heading", { name: "Mesa " + code, exact: true }),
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

test("pedido cambia cantidades y recupera un fallo sin duplicar", async ({
  page,
}, info) => {
  const mobile = info.project.name === "mobile";
  const code = mobile ? "07" : "05";
  await login(page);
  await page.getByLabel("Estado de mesa").selectOption("Libre");
  await firstTable(page, code).getByRole("button").click();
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
  await page.route(
    "**/api/v1/tables/*/order",
    (route) =>
      route.fulfill({
        status: 503,
        json: { message: "Sin conexión. El pedido sigue guardado." },
      }),
    { times: 1 },
  );
  panel = await orderPanel(page, mobile);
  await panel.getByRole("button", { name: "Revisar y enviar comanda" }).click();
  await page.getByRole("button", { name: "Confirmar comanda" }).click();
  await expect(page.getByRole("alert")).toContainText("pedido sigue guardado");
  await expect(page.getByText("2 × Alitas BBQ", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Confirmar comanda" }).click();
  await expect(
    page.getByRole("heading", { name: "Consumo de la mesa" }),
  ).toBeVisible();
  await expect(page.locator(".round")).toHaveCount(1);
  await expect(page.locator(".round")).toContainText("2 × Alitas BBQ");
  await page
    .getByRole("button", { name: "Volver a mesas", exact: true })
    .click();
  await expect(firstTable(page, code)).toContainText("Ocupada");
  await expect(firstTable(page, code)).toContainText("56.00");
  await firstTable(page, code).getByRole("button").click();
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
}, info) => {
  const code = info.project.name === "mobile" ? "11" : "09";
  await login(page);
  await firstTable(page, code).getByRole("button").click();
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

test("cancelar una atención vacía exige confirmación", async ({
  page,
}, info) => {
  const code = info.project.name === "mobile" ? "15" : "13";
  await login(page);
  await firstTable(page, code).getByRole("button").click();
  await page.getByRole("button", { name: "Agregar Alitas BBQ" }).click();
  await page.getByRole("button", { name: /Agregar al pedido/ }).click();
  const panel = await orderPanel(page, info.project.name === "mobile");
  await panel.getByRole("button", { name: "Restar Alitas BBQ" }).click();
  await panel.getByRole("button", { name: "Cancelar atención" }).click();
  const dialog = page.getByRole("dialog", { name: /Cancelar la atención/ });
  await expect(
    dialog.getByRole("button", { name: "Continuar atención" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await page.getByRole("button", { name: "Volver a la cuenta" }).click();
  await expect(
    page.getByRole("heading", { name: "Consumo de la mesa" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Cancelar atención" }).click();
  await dialog.getByRole("button", { name: "Cancelar atención" }).click();
  await expect(firstTable(page, code)).toContainText("Libre");
});
