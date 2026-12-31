# Modelo lógico de datos (independiente de BD)

No es un esquema SQL ni una selección de motor. Se propone un establecimiento local único; multisedes queda fuera del MVP.

| Entidad | Campos |
|---|---|
| Zone | id UUID, name, displayOrder entero >=0, isActive, createdAt, updatedAt, version |
| Table | id UUID, zoneId, code, name, capacity entero positivo, status, isActive, createdAt, updatedAt, version |

Zone 1 — N Table. Identificadores generados por el servidor. Fechas UTC ISO 8601. Versiones enteras comienzan en 1 y aumentan por modificación efectiva. Código de mesa único incluso entre inactivas; normalizar trim y mayúsculas. Nombre de zona único ignorando mayúsculas y espacios externos. Referencia a zona existente. No borrado físico.

Estados operativos de fase 0: Libre, Ocupada y Por cobrar. Códigos propuestos para `status`: AVAILABLE, OCCUPIED y PENDING_PAYMENT. `zoneId` se asigna al crear la mesa. `isActive` representa la baja administrativa. Véase [MODULE-TABLES](MODULE-TABLES.md).

## Adaptador temporal
Map privados y datos ficticios deterministas: zona Salón, Terraza; mesas M01 (4), M02 (2), M03 (6). Inicialmente AVAILABLE. Sin archivos de persistencia. Reiniciar restaura seeds. Cada prueba obtiene un almacén aislado.

## Garantías futuras
Unicidad, integridad referencial, atomicidad de cambios de versión y consistencia entre zona activa y mesa activa. Evaluar motores y ORM mediante ADR posterior, incluyendo migraciones, transacciones, concurrencia, mantenimiento y pruebas. No generar schema Prisma, SQL ni migraciones ahora.
