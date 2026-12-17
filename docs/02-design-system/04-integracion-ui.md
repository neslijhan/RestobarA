# Personalización de Ionic, Tailwind y PrimeNG
Una fuente de verdad: tokens semánticos CSS; mapear a variables Ionic, tema Tailwind y preset PrimeNG según versiones compatibles. No duplicar hexadecimales en páginas.
- Ionic: navegación, ion-app/content/router-outlet directos; tabs, modales, inputs táctiles, toast, alertas. Personalizar mediante variables públicas y CSS Shadow Parts; no modificar node_modules.
- Tailwind: grids, flex, responsive, espaciado, composición y componentes propios. Controlar preflight/reset y orden de capas CSS; evitar conflictos con Ionic.
- PrimeNG: tablas, filtros, calendarios y selectores avanzados principalmente en administración. Mapear preset a tokens y selector dark común; evitar mezclar dos sistemas de modal para una misma interacción.
- Angular: standalone, Reactive Forms, Signals para estado local propuesto; wrappers de formulario compatibles con accesibilidad y formularios Angular.
- Storybook: catálogo aislado, controles, estados, responsive y temas; validar integración con estilos globales.

No envolver todo Ionic: crear wrappers solo cuando aporten contrato, consistencia o comportamiento reutilizable. No fijar APIs específicas de versiones hasta validar compatibilidad. Mantener estilos propios y evitar selectores privados/deep.
