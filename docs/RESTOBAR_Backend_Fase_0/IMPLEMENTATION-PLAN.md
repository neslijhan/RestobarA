# Plan posterior a Fase 0

| Hito | Trabajo | Criterio de salida |
|---|---|---|
| 0 | Aprobar documentos y contrastar frontend | decisiones registradas |
| 1 | Inicializar Nest y scripts | build y arranque local |
| 2 | Configuración, errores, validación, health y OpenAPI | smoke tests |
| 3 | Dominio, puertos y adaptador en memoria | pruebas de invariantes |
| 4 | Zonas y mesas, coordinación atómica | endpoints y concurrencia verificados |
| 5 | Calidad y pruebas | evidencias de comandos, pendientes explícitos |
| 6 | Contrato con Ionic y README | ejemplos reproducibles y aprobación |

No implementar persistencia real ni integración frontend en estos hitos sin aprobación adicional. Cada hito: inspeccionar archivos, planificar cambios, implementar alcance aprobado, revisar diff, ejecutar verificaciones disponibles y actualizar README. No crear commits ni publicar ramas sin autorización.

## Registro de decisiones pendientes
- Ampliación propuesta para el flujo del mozo hasta la precuenta, con cancelación confirmada, modales en la librería y conexión de Ionic. SQLite local se propone para esta prueba. Caja queda para una etapa posterior. Véase [integración local](PLAN-EJECUCION-LOCAL.md#propuesta-de-integración-local-sin-mock-de-ionic).
- Motor definitivo y ORM pendientes de decisión.
- Flujo confirmado **Libre → Ocupada → Por cobrar → Libre**. La precuenta activa Por cobrar y la reapertura devuelve la mesa a Ocupada. Caja confirma el pago completo y la mesa pasa inmediatamente a Libre. La confirmación de Caja sustituye la espera por el cierre de la cuenta y la preparación de la mesa. Bloqueo, desbloqueo y cambio de zona de una mesa quedan para otra fase. Véase [el plan local](PLAN-EJECUCION-LOCAL.md#6-máquina-de-estados-y-concurrencia).
- Versiones exactas, contratos HTTP, límites de campos y soporte multisedes: revisar antes de implementar.
- Autenticación, despliegue externo, Docker y tiempo real: fuera del MVP local.
