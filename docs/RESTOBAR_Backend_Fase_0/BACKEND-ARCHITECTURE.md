# Arquitectura modular

Monolito modular, un proceso local. Separación pragmática por dominio.

```text
src/
  main.ts
  app.module.ts
  config/
  common/filters/
  modules/
    zones/{domain,application,infrastructure,presentation}/
    tables/{domain,application,infrastructure,presentation}/
    seating/  # coordinación de operaciones entre zonas y mesas
  infrastructure/memory/
test/
docs/
```

- Presentation: controllers, DTO, validación HTTP y traducción de errores.
- Application: casos de uso, coordinación y puertos de repositorio.
- Domain: entidades, invariantes y transiciones; sin imports de Nest ni almacenamiento.
- Infrastructure: adaptadores en memoria, proveedores Nest y futura persistencia.

Dependencias: presentation → application → domain; infrastructure implementa puertos internos. Nest conecta implementaciones mediante tokens de inyección. No exponer Map ni entidades mutables fuera del adaptador. Retornar copias y mantener una única instancia de almacenamiento por aplicación.

Las operaciones que cruzan zonas y mesas deben compartir una frontera de consistencia: puerto de unidad de trabajo o coordinador atómico en memoria. Evitar dependencias circulares entre módulos. No introducir CQRS, buses, microservicios o abstracciones sin caso de uso.

La futura BD implementará los mismos puertos y garantías; no se promete sustitución sin cambios de infraestructura ni migraciones.
