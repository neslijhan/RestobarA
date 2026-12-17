# Reglas de negocio
## RN-01 Multiempresa
Aislar empresas y sucursales; validar permisos en backend futuro; soporte Super Admin auditado; suspensión conserva datos; límites por plan.
## RN-02 Usuarios
Cuenta individual; permisos por acción; autorización registra solicitante y autorizador; desactivación conserva historial.
## RN-03 Productos
Agotados/inactivos no se agregan; variantes obligatorias; extras actualizan precio; líneas conservan precio, descripción e impuestos originales; estación requerida para productos preparados.
## RN-04 Mesas
Una cuenta principal abierta por mesa con divisiones asociadas; no eliminar mesa ocupada; traslado conserva historial; unión no duplica; no liberar con pendientes; editar plano no altera cuentas.
## RN-05 Pedidos
Empresa, sede y canal obligatorios; local asociado a mesa o cuenta de barra (modalidad pendiente); otros canales sin mesa; borradores editables; enviados no se eliminan silenciosamente; anulación con motivo/autorización; nueva ronda solo envía novedades; evitar duplicados.
## RN-06 Impresión
Distribuir por estación; varios trabajos por comanda; fallo no borra pedido; copia identificada; distinguir envío de confirmación física; cancelación genera aviso a estación. Sin KDS: preparación manual si se registra.
## RN-07 Caja (diferido)
Un turno abierto por caja física; cobro con turno autorizado; saldo inicial; movimientos con motivo; cierre conserva diferencias e historial; jornada puede cruzar medianoche.
## RN-08 Pagos (diferido)
Pagos aplicados no superan saldo; efectivo recibido puede generar vuelto; descuentos autorizados; propina separada; saldo cero implica pagado; devolución referencia pago original; no eliminar pagos confirmados.
## RN-09 Otros canales
Delivery requiere contacto y dirección; envío separado; entrega independiente de pago; incidencias registradas; cancelación pagada requiere resolver pago. Para llevar admite pago anticipado o al recojo.
## RN-10 Integridad
Auditar cambios críticos; conservar datos históricos; evitar operaciones duplicadas y conflictos; tickets internos no fiscales.

## Estados separados
- Mesa: libre, ocupada, por cobrar, limpieza, bloqueada; reservada futura.
- Cuenta: abierta, por cerrar, cerrada, cancelada.
- Comanda: borrador, confirmada, enviada; modificaciones y anulaciones como eventos.
- Impresión: pendiente, procesando, enviada, confirmada si verificable, error, incierta.
- Pago: pendiente, parcial, pagado, reembolso parcial/reembolsado.
- Delivery: recibido, preparando, listo, en camino, entregado, incidencia, cancelado.

Las reglas de caja se conservan para diseño posterior; no desarrollar cobros reales ahora.
