# Catálogo de estados de mesas — RESTOBAR

Fecha: 24 de diciembre de 2026. Alcance: contrato actual del frontend y referencia para integrar la futura API de mesas.

La fuente de verdad actual es `TableStatus` en [contracts.ts](../../src/app/core/contracts.ts). Existen **cinco estados implementados**. Los códigos técnicos sugeridos en este documento son una propuesta para la futura API; todavía no forman parte del contrato ejecutable.

## 1. Estados actuales

| Valor exacto de `Table.status` | Significado | Comportamiento actual en el POS | Relación con la cuenta | Presentación |
|---|---|---|---|---|
| `Libre` | Mesa disponible para iniciar una atención. | Permite seleccionar, indicar comensales y confirmar apertura. También puede ser destino de un traslado. | No debe tener una cuenta principal activa. Abrir crea una cuenta `Abierta`. | Verde, texto «Libre» y acción «Abrir mesa». |
| `Ocupada` | Mesa con atención iniciada. Puede tener un borrador, pedidos enviados o todavía ningún producto. | Seleccionar abre la cuenta existente. Permite gestionar productos y rondas con cuenta abierta; no permite una segunda apertura. Puede ser destino de una unión. | Cuenta principal `Abierta`. | Ámbar, texto «Ocupada» y acción «Ver cuenta». |
| `Por cobrar` | Mesa cuya precuenta fue solicitada; la atención está pendiente de resolución en caja. | Seleccionar abre su cuenta. Permite consultar consumo y reabrir atención. Agregar productos exige reabrir primero. | Cuenta `Por cerrar`. No significa que el pago esté realizado. | Azul, texto «Por cobrar» y acción «Ver cuenta». |
| `Limpieza` | Mesa temporalmente fuera de atención por limpieza. | Tarjeta deshabilitada: no permite abrir ni seleccionar desde el POS. | No hay una operación de cuenta asociada a este estado implementada. | Neutro/gris y texto «Limpieza». |
| `Bloqueada` | Mesa fuera de disponibilidad operativa. | Tarjeta deshabilitada: no permite abrir ni seleccionar desde el POS. | No hay una operación de cuenta asociada a este estado implementada. | Neutro/gris y texto «Bloqueada». |

Los colores se obtienen del [Design System](../02-design-system/02-colores-temas.md). El texto del estado debe permanecer visible para que su interpretación no dependa del color.

`Todos` es un filtro de interfaz, **no un estado de mesa**. `Reservada` es una posibilidad futura, **no un valor admitido actualmente**.

## 2. Contrato utilizado hoy

```typescript
export type TableStatus =
  | "Libre"
  | "Ocupada"
  | "Por cobrar"
  | "Limpieza"
  | "Bloqueada";
```

Una respuesta que se adapte directamente al modelo actual debe respetar estos valores, incluyendo mayúsculas, espacios y tildes.

Ejemplo de mesa ocupada compatible con el modelo `Table`:

```json
{
  "id": "M01",
  "tenantId": "empresa-a",
  "branchId": "centro",
  "zone": "Principal",
  "capacity": 6,
  "status": "Ocupada",
  "waiter": "Carlos",
  "guests": 3,
  "reference": "Cumpleaños"
}
```

`waiter`, `guests` y `reference` son opcionales en el contrato actual. La cuenta y sus pedidos se consultan por separado: `Account.tableId` relaciona la cuenta con `Table.id`. El modelo de mesa no contiene una propiedad `orderId` ni `accountId`.

## 3. Transiciones implementadas en el mock

| Estado inicial | Operación | Estado resultante | Condiciones / efectos |
|---|---|---|---|
| `Libre` | Abrir mesa (`open`) | `Ocupada` | Mesa existente y libre; comensales enteros entre 1 y la capacidad. Crea cuenta `Abierta`, asigna responsable y registra comensales/referencia. |
| `Ocupada` | Agregar o modificar borrador | `Ocupada` | Cuenta abierta; validación de productos y cantidades. No cambia el estado de mesa. |
| `Ocupada` | Confirmar pedido (`confirm`) | `Ocupada` | Borrador no vacío y válido. Guarda una ronda y mantiene la cuenta abierta. Un fallo de impresión no libera la mesa. |
| `Ocupada` | Solicitar precuenta (`prebill`) | `Por cobrar` | Sin borrador pendiente y con al menos una ronda. La cuenta pasa a `Por cerrar`. |
| `Por cobrar` | Reabrir atención (`reopen`) | `Ocupada` | La cuenta pasa a `Abierta`. |
| `Ocupada` o `Por cobrar` | Trasladar cuenta (`transfer`, sin unión) | Origen: `Libre`; destino: `Ocupada` o `Por cobrar` | Destino libre y distinto del origen. La cuenta cambia su `tableId`; el estado del destino se deriva del estado de esa cuenta. Se rechaza si origen o destino están confirmando un pedido. |

La unión está disponible en el mock, pero sus reglas de conservación de comensales y coherencia de estados tienen hallazgos preexistentes en [revision-src.md](../reviews/revision-src.md). No usar esa rama como especificación definitiva de la futura API.

Un error de apertura conserva la mesa sin abrir. Un error de registro del pedido conserva la mesa ocupada y su borrador. No existe un estado de mesa `Error`, `Confirmando` o `Sin conexión`: esos son estados de operación/interfaz.

## 4. Transiciones pendientes de definición

El catálogo incluye `Limpieza` y `Bloqueada`, pero actualmente se cargan desde fixtures. No hay operaciones del POS para entrar o salir de estos estados.

Antes de implementar estas operaciones en la API se deben definir:

- Qué ocurre después de cobrar: liberar directamente o pasar por limpieza.
- Qué acción y permiso finalizan la limpieza.
- Qué roles pueden bloquear/desbloquear y qué motivo deben registrar.
- Si un bloqueo exige ausencia de cuenta activa y cómo se resuelven cuentas pendientes.
- Las reglas de reservas, si se incorpora `Reservada` en otra versión.

Estas decisiones no están implementadas ni aprobadas por este catálogo. El cobro y cierre definitivo de cuenta pertenecen a una fase posterior.

## 5. Propuesta de códigos estables para la futura API

Separar el código técnico de la etiqueta visible permite cambiar traducciones sin alterar integraciones.

| Código propuesto | Etiqueta / valor actual en frontend |
|---|---|
| `AVAILABLE` | `Libre` |
| `OCCUPIED` | `Ocupada` |
| `AWAITING_PAYMENT` | `Por cobrar` |
| `CLEANING` | `Limpieza` |
| `BLOCKED` | `Bloqueada` |

Ejemplo propuesto de una entrada del catálogo:

```json
{
  "code": "AVAILABLE",
  "label": "Libre"
}
```

Estos códigos no tienen identificadores numéricos asignados ni un endpoint acordado. Si la API los adopta, su adaptador deberá convertirlos a `TableStatus` mientras el frontend conserve su contrato actual. Debe validar códigos desconocidos y mostrar un error recuperable; nunca convertir silenciosamente un código desconocido en `Libre`.

## 6. Reglas para la integración futura

- Validar en servidor la empresa, sucursal, permisos y estado vigente de la mesa.
- Garantizar una sola cuenta principal activa por mesa. La apertura debe ser atómica frente a solicitudes concurrentes.
- Resolver transiciones mediante operaciones de negocio, con sus condiciones, en lugar de aceptar cambios arbitrarios del campo `status`.
- Evitar duplicados mediante una estrategia de idempotencia en servidor. La protección del mock es únicamente local y en memoria.
- Mantener coherencia entre mesa y cuenta: `Ocupada` / `Abierta`, `Por cobrar` / `Por cerrar`.
- Tratar disponibilidad operativa, estado de cuenta, pedido, impresión y pago como conceptos separados. `Por cobrar` no acredita un pago; `Ocupada` no exige un pedido ya confirmado.
- No deducir disponibilidad a partir de `waiter` o `guests`: los fixtures actuales pueden incluir esos campos en mesas libres. Usar `status` y validar la consistencia de los datos recibidos.
- Definir cómo informar conflictos de estado y refrescar la mesa desde servidor después de cada operación exitosa o conflicto.

## 7. Fuentes y verificación documental

- [Contrato de mesa y cuenta](../../src/app/core/contracts.ts).
- [Operaciones del mock](../../src/app/mocks/services/restaurant.mock.ts).
- [Fixtures de mesas](../../src/app/mocks/fixtures/restaurant.ts).
- [Componente de mesa](../../src/app/features/pos/components/table-card.ts).
- [Reglas de negocio y estados separados](../01-producto/04-reglas-negocio.md).
- [Alcance del mock y futura migración](02-mock-backend.md).

Documento contrastado con el código y documentación actuales. Se verifican valores y enlaces locales. Cambios limitados a documentación: controles de código, compilación, pruebas, cobertura y SonarQube **NO APLICA** a esta entrega documental; no constituye certificación del frontend ni de una API existente.
