# Seguridad y ejecución local

Escuchar únicamente en 127.0.0.1 por defecto. No publicar puertos ni túneles. CORS con origen exacto del frontend local (propuesto http://localhost:8100); no wildcard con credenciales. Validar variables de entorno al inicio, DTO con whitelist y forbidNonWhitelisted. Limitar tamaño de cuerpo; cabeceras seguras con Helmet si se aprueba dependencia. Logs estructurados con requestId, método, ruta, estado y duración; no cuerpos completos, tokens ni datos personales. No devolver stack traces.

`.env.example` propuesto: HOST=127.0.0.1, PORT=3000, NODE_ENV=development, CORS_ORIGIN=http://localhost:8100. No DATABASE_URL ni credenciales. `.env` fuera de Git. Health `/health` verifica proceso, no inventa conectividad a BD. Swagger solo local.

Sin autenticación en este prototipo local con datos ficticios. Antes de acceso LAN, emulador remoto o producción: aprobar autenticación, autorización, aislamiento, TLS, rate limiting y estrategia de persistencia. No utilizar para operaciones reales.
