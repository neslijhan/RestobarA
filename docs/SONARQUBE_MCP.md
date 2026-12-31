# Conexión MCP con SonarQube

Configuración de Codex limitada a RESTOBAR, usando el servidor MCP oficial
`sonarsource/sonarqube-mcp` mediante Docker y STDIO.

## Activación

1. Instalar Docker y arrancar su motor. No está disponible en la terminal usada para preparar esta configuración.
2. Usar `.codex/config.toml`, ya preparado localmente. En otro checkout, crearlo desde la raíz con `cp .codex/config.toml.example .codex/config.toml`.
3. En el archivo local, reemplazar `FAKE_SONARQUBE_TOKEN_REEMPLAZAR` por un **User token** de SonarQube y ajustar `SONARQUBE_URL` a la instancia real.
4. Abrir el repositorio como proyecto de confianza en Codex y reiniciar el cliente para cargar el MCP. Revisar `/mcp` y solicitar una consulta del proyecto SonarQube.

La URL de ejemplo `http://host.docker.internal:9000` permite que el contenedor
acceda a SonarQube en el puerto 9000 del Mac anfitrión. Para una instancia remota,
usar su URL HTTPS accesible desde Docker. Esta configuración no instala ni inicia
una instancia SonarQube.

El archivo local `.codex/config.toml` está excluido de Git. La plantilla versionada
contiene únicamente un token ficticio; conservarla sin credenciales reales.

El MCP permite consultar SonarQube y usar sus herramientas disponibles. Añadirlo
no configura un análisis del repositorio ni acredita un Quality Gate. La conexión
real queda pendiente de Docker, una instancia compatible y credenciales válidas.

## Referencias

- [Configuración oficial de SonarQube MCP para Codex](https://github.com/SonarSource/sonarqube-mcp-server#manual-setup).
- [Configuración MCP de Codex por proyecto](https://developers.openai.com/codex/mcp/).
