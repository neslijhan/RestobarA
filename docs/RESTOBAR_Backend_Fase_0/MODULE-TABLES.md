# Especificación funcional — Mesas y zonas

## Casos de uso
Crear, listar, consultar, editar y desactivar zonas y mesas; filtrar mesas por zona/estado; cambiar estado; resumen de ocupación. No crear pedidos, cuentas, cobros ni reservas.

Fase 0 opera con Libre, Ocupada y Por cobrar. Códigos propuestos para la API y el dominio: AVAILABLE, OCCUPIED y PENDING_PAYMENT. Bloqueo, desbloqueo y cambio de zona de una mesa quedan para otra fase. Limpieza y Reservada se difieren.

Flujo confirmado **Libre → Ocupada → Por cobrar → Libre**, con reapertura Por cobrar → Ocupada. El [flujo del mozo y la consulta de estado](PLAN-EJECUCION-LOCAL.md#flujo-del-mozo-y-consulta-de-estado) detallan la interacción con pedidos y Caja.

| Estado | Transiciones permitidas |
|---|---|
| AVAILABLE | OCCUPIED al iniciar el pedido |
| OCCUPIED | PENDING_PAYMENT |
| PENDING_PAYMENT | OCCUPIED, AVAILABLE (solo por confirmación de Caja) |

Por cobrar se activa al registrar la solicitud de precuenta del cliente, independientemente del éxito de impresión. Una comanda de cocina/barra no provoca este cambio; reimprimir tampoco cambia el estado. Ante fallo de impresión, conservar Por cobrar y permitir el reintento. La precuenta no acredita pago ni libera la mesa. Si el cliente pide otra ronda, reabrir la atención devuelve la mesa a Ocupada. En Ionic la precuenta cambia también la cuenta a Por cerrar y reabrir la atención la devuelve a Abierta.

Caja confirma el pago completo y la mesa pasa inmediatamente a Libre. La confirmación de Caja sustituye la espera por el cierre de la cuenta y la preparación de la mesa.

Propuesta técnica para el prototipo local: simular la confirmación de Caja con `POST /tables/:id/payment-confirmation` y cuerpo `{"version": 3}`. Solo una mesa activa en `PENDING_PAYMENT` con versión vigente pasa a `AVAILABLE` (200, versión 4 en el ejemplo). Estado incompatible o versión obsoleta: 409 sin cambios. La operación registra el cambio de estado en memoria. Caja, cuentas y pasarela de pago quedan fuera del prototipo.

Reglas propuestas. Estado inicial AVAILABLE. Repetir el estado mediante PATCH con versión vigente conserva la versión. Transición prohibida devuelve 409. La baja administrativa usa isActive y se permite solo en AVAILABLE. Las mesas inactivas rechazan cambios. La zona se asigna al crear la mesa. Una zona inactiva impide altas y ediciones. La baja de zona requiere que tenga cero mesas activas.

## Concurrencia
Todas las mutaciones de recursos existentes requieren versión esperada. Comprobar versión, invariantes y escritura como una operación indivisible. Dos solicitudes con misma versión que intenten ocupar una mesa: una exitosa y otra 409. Coordinar también creación de mesas frente a desactivación de zona. En memoria, usar sección síncrona sin await entre comprobación y escritura o exclusión mutua equivalente. Garantía limitada a un proceso.

## Resumen
Contar solo mesas activas, opcionalmente por zona; total y conteo por cada estado, incluso cero. No inferir comensales ni ingresos.

## Pendientes
La aprobación integral incluye los códigos, el contrato HTTP y las reglas de baja. Véase [el plan local](PLAN-EJECUCION-LOCAL.md#6-máquina-de-estados-y-concurrencia).
