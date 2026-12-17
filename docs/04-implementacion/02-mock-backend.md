# Backend simulado (mock simple)
## Alcance
Carpeta src/app/mocks/ independiente del UI. Sin NestJS, servidor HTTP, base de datos ni credenciales reales. Servicios TypeScript implementan contratos definidos en core; inyección Angular permite reemplazarlos posteriormente. Retornos asíncronos simulados con latencia configurable; estado en memoria y reset explícito. Persistencia local opcional posterior, no requisito inicial.

## Fixtures
Empresas A/B ficticias, sede Centro, usuarios Carlos/Andrea y roles, zonas Principal/Terraza/VIP/Barra, mesas en estados variados, productos y modificadores, estaciones Cocina/Barra/Caja, cuentas, rondas, trabajos de impresión. Ejemplo: hamburguesa 25, alitas 28, Pisco Sour 22, cerveza 12 PEN. Sin datos personales reales.
## Contratos conceptuales (no API definitiva)
Auth: login/logout/sesión simulada. Tables: listar por sede/zona, abrir, trasladar, unir. Catalog: categorías, buscar, disponibilidad. Orders: consultar cuenta, agregar/editar/quitar borrador, confirmar ronda, solicitar anulación/precuenta. Print: listar trabajos, simular resultado, reintentar/copia. Otros módulos se agregan cuando se diseñen sus vistas.
## Estado y consistencia
Identificadores estables, tenantId/branchId en registros relevantes, cantidades positivas, precios en céntimos enteros para cálculos, totales derivados, líneas configuradas distintas, rondas inmutables tras envío, idempotencia simulada con identificador de operación. El mock filtra empresa/sede para UX, no es una barrera de seguridad. Separar estados de mesa, cuenta, comanda e impresión.
## Escenarios
Normal; catálogo vacío; agotado; latencia; error de carga; impresión parcial/error/incierta; doble confirmación; permiso simulado denegado; desconexión simulada; reset. Confirmar pedido guarda ronda y genera trabajos por estación; no imprime físicamente. Reintento conserva identificador cuando corresponda y copia explícita genera nuevo trabajo marcado. No mostrar éxito físico sin confirmación.
## Migración futura
Sustituir implementación mock por adaptadores HTTP/tiempo real; mantener contratos de UI, revisar DTO y errores; mover reglas críticas y permisos al servidor; no copiar mock como backend de producción.
