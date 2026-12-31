# Estándares de código

TypeScript strict; evitar any explícito, aserciones no justificadas y non-null assertions. Usar unknown y estrechamiento de tipos. DTO separados de dominio. Funciones pequeñas, nombres expresivos en inglés, documentación en español. Controladores delgados, dependencias inyectadas, errores de dominio traducidos en frontera HTTP. No lógica de negocio en DTO, controllers ni adaptadores.

Complejidad cognitiva máxima 10 por función; no confundir con complejidad ciclomática. Revisar duplicación, seguridad, fiabilidad y mantenibilidad. Propuesta para código nuevo: cobertura >=80%, duplicación <=3%, cero problemas críticos y revisión de hotspots. Configurar perfil Sonar con umbral 10 si está disponible; no afirmar cumplimiento sin análisis real. ESLint, compilación y pruebas sin errores. No ocultar fallos con supresiones, exclusiones o cambios arbitrarios de tests.

Revisar diff, alcance, tipado, concurrencia, validaciones, manejo de errores y pruebas. Reportar comando, resultado y limitaciones. No añadir dependencias ni modificar frontend sin aprobación.
