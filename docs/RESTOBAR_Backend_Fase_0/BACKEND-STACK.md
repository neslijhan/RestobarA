# Stack tecnológico

| Elemento | Decisión |
|---|---|
| Framework | NestJS (confirmado) |
| Runtime | Node.js LTS compatible, versión por verificar |
| Lenguaje | TypeScript strict |
| HTTP | Adaptador Express predeterminado de NestJS, propuesto |
| Paquetes | npm y lockfile, propuesto |
| API | REST y OpenAPI |
| Validación | class-validator y class-transformer, propuestos |
| Pruebas | Jest y Supertest, propuestos |
| Calidad | ESLint, Prettier, criterios SonarQube |
| BD / ORM | Sin seleccionar |
| Almacenamiento temporal | Adaptador en memoria |
| Ejecución | Local, sin infraestructura obligatoria |

Antes de instalar: verificar compatibilidad de Node, Nest, TypeScript y herramientas de pruebas; registrar versiones exactas y justificar dependencias. No instalar drivers, ORM, Docker, Redis ni servicios externos sin aprobación. No asumir que SonarQube está instalado.
