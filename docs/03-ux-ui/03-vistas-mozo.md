# Especificación de vistas del mozo
Dirección visual: SaaS gastronómico premium, fotos reales autorizadas, superficies claras, azul petróleo, menta, tipografía Inter; no apariencia de wireframe. Diseñar mobile y tablet/desktop antes de implementar. No se incluyen archivos Figma ni imágenes finales en esta entrega.

| Vista | Contenido y acciones | Estados a diseñar |
|---|---|---|
| MZ-01 Login | Marca, usuario, contraseña visible/oculta, recuperar, iniciar | vacío, error, loading, sesión simulada |
| MZ-02 Mesas | saludo, sede, contadores, zonas, mis mesas, cuadrícula/plano, tarjetas | libre, ocupada, por cobrar, limpieza, bloqueada, vacío |
| MZ-03 Apertura actual del mock | En el flujo integrado, la selección de mesa Libre lleva directamente a MZ-04 | Consulta de disponibilidad y reintento |
| MZ-04 Carta | búsqueda, categorías, fotos, precio, agregar, barra de pedido | agotado, sin resultados, loading, carrito vacío |
| MZ-05 Producto | variante, acompañamiento, extras, observaciones, cantidad, total | obligatorio sin elegir, válido, agotado |
| MZ-06 Pedido | líneas configuradas, cantidades, subtotal, editar/quitar, confirmar | vacío, borrador, error, confirmando |
| MZ-07 Comanda | resumen por estación, confirmar y resultado | éxito simulado, parcial, error, incierto |
| MZ-08 Cuenta | consumo acumulado, rondas enviadas, pendientes, agregar | abierta, pendientes, por cobrar |
| MZ-09 Acciones | traslado, unión, comensales, mozo, dividir, copia, historial, anular | permiso denegado, autorización, confirmación |
| MZ-10 Precuenta | detalle, total, solicitar a caja | pendientes, solicitada, reabrir según permiso |
| MZ-11 Mis mesas | filtro de asignación, acceso a cuenta | vacío, ocupadas, por cobrar |
| MZ-12 Perfil | empleado, sede, sesión, salir | confirmación, sesión simulada |

## Cancelar atención

Diseño propuesto para MZ-06. Al retirar el último producto antes de enviar la primera comanda, mantener la mesa Ocupada y ofrecer **Cancelar atención** junto a **Agregar productos**. Abrir el modal solo al elegir cancelar.

| Elemento | Diseño |
|---|---|
| Título | ¿Cancelar la atención de la mesa M01? |
| Mensaje | La mesa quedará libre para otro pedido. |
| Acción inicial | Continuar atención |
| Acción de confirmación | Cancelar atención, con el estilo de acción destructiva |
| Disposición | Panel inferior en móvil y diálogo centrado en tablet y escritorio. Usar los colores y la tipografía del sistema. |
| Resultado | Al confirmar, volver al salón y mostrar la mesa Libre. Si cambió la atención, actualizar la vista y explicar el cambio. |

Usar [rb-confirm-dialog](../02-design-system/03-componentes.md#confirmación-de-atención). El modal de anulación de productos enviados conserva su flujo propio.

## Reglas visuales
Mobile: CTA inferior accesible, safe area, scroll sin ocultar acciones, detalle en sheet o ruta. Tablet/desktop: panel de pedido 320–400px, catálogo flexible, navegación lateral. Plano y cuadrícula muestran misma fuente de datos. Editor de plano reservado a administrador; arrastre con alternativa accesible. Evitar gráficos financieros en inicio del mozo. Mostrar estado mediante texto e icono además de color.
