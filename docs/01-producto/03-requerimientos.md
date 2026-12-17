# Requerimientos funcionales

Todos son alcance funcional de producto; en UI-First se simulan, no se implementa infraestructura real.

## RF-01 — Administración SaaS
- RF-01.01: Alta manual de empresas.
- RF-01.02: asignar planes y límites.
- RF-01.03: propietario inicial.
- RF-01.04: activar/suspender/reactivar.
- RF-01.05: vigencia y consulta de suscripciones.

## RF-02 — Empresa y sucursal
- RF-02.01: Datos comerciales, RUC, logotipo.
- RF-02.02: sedes.
- RF-02.03: moneda, zona horaria, impuestos.
- RF-02.04: horarios y jornada comercial.
- RF-02.05: canales.
- RF-02.06: numeración interna.

## RF-03 — Usuarios y permisos
- RF-03.01: Login/logout y recuperación.
- RF-03.02: empleados.
- RF-03.03: roles y permisos por acción.
- RF-03.04: sucursales.
- RF-03.05: autorización de supervisor.
- RF-03.06: auditoría.

## RF-04 — Carta
- RF-04.01: Categorías/subcategorías.
- RF-04.02: platos, bebidas y cócteles.
- RF-04.03: fotos, precios, variantes, extras, modificadores.
- RF-04.04: estaciones.
- RF-04.05: agotados.
- RF-04.06: precios por sede/canal propuestos.

## RF-05 — Mesas
- RF-05.01: Zonas, capacidad, plano arrastrable y cuadrícula.
- RF-05.02: estado y consumo.
- RF-05.03: abrir, asignar, trasladar, unir, bloquear.

## RF-06 — Pedidos
- RF-06.01: Local, agregar rondas.
- RF-06.02: cantidades y observaciones.
- RF-06.03: variantes.
- RF-06.04: envío parcial/completo.
- RF-06.05: cancelaciones autorizadas.
- RF-06.06: historial y reimpresión.

## RF-07 — Impresión
- RF-07.01: Impresoras por sede.
- RF-07.02: estaciones.
- RF-07.03: enrutamiento.
- RF-07.04: trabajos separados.
- RF-07.05: modificación/anulación.
- RF-07.06: estado, error, reintento, copia.
- RF-07.07: formato de ticket.

## RF-08 — Para llevar
- RF-08.01: Sin mesa.
- RF-08.02: referencia cliente.
- RF-08.03: número atención.
- RF-08.04: hora recojo.
- RF-08.05: preparación y entrega manual.
- RF-08.06: pago anticipado o al recoger.

## RF-09 — Delivery
- RF-09.01: Cliente, teléfono, dirección.
- RF-09.02: zonas y costo.
- RF-09.03: repartidor.
- RF-09.04: despacho, entrega, incidencia.
- RF-09.05: estado pago independiente.
- RF-09.06: cancelación.

## RF-10 — Caja
- RF-10.01: Caja física.
- RF-10.02: apertura, saldo inicial.
- RF-10.03: ingresos/egresos.
- RF-10.04: arqueo, importes declarados, diferencias.
- RF-10.05: cierre e historial.

## RF-11 — Cobros
- RF-11.01: Precuenta.
- RF-11.02: dividir por producto o importe.
- RF-11.03: pagos parciales/mixtos.
- RF-11.04: efectivo, tarjeta, Yape, Plin.
- RF-11.05: vuelto.
- RF-11.06: descuentos, propinas.
- RF-11.07: ticket y liberación.

## RF-12 — Ventas
- RF-12.01: Historial y filtros.
- RF-12.02: detalle productos/pagos.
- RF-12.03: reimpresión.
- RF-12.04: anulación/devolución.
- RF-12.05: motivos y exportación.

## RF-13 — Reportes
- RF-13.01: Jornada, canal, método de pago, productos, mozo, ticket promedio, descuentos, caja y exportación.

## RF-14 — Auditoría
- RF-14.01: Acciones críticas, cambios de precios/permisos, autorizaciones, impresión, turnos y parámetros.

Roles propuestos: Super Admin, propietario, administrador, supervisor, cajero, mozo, cocinero/bartender (sin sesión obligatoria), almacenero y contador. Los últimos roles se habilitan según módulos.
