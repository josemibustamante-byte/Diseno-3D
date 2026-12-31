# Flash Design Studio

Gestor local de repositorios CAD para Flash Holds, Maoki y otras líneas de producto.

## Abrir
Doble clic en Iniciar.cmd o ejecutar node server.mjs desde esta carpeta. Abrir http://127.0.0.1:4180.
Requiere Node.js 22 o posterior. No necesita instalar paquetes. Para pruebas: node --test --test-isolation=none.

## Flujo de trabajo
- Crear un repositorio por diseño.
- Registrar cambios (commits) con archivos CAD adjuntos y/o referencias de Fusion.
- Crear ramas experimentales desde una versión existente; los archivos originales quedan intactos.
- Solicitar modificaciones en lenguaje natural y copiar el mensaje a ChatGPT/Codex.
- Registrar el resultado como cambio y proponer integración a principal. La integración de ramas solo permite avance directo; no fusiona geometría CAD divergente.
- Liberar una versión de fabricación: queda fijada al cambio elegido, incluso si continúa el diseño.
- Conexión Fusion: inspeccionar herramientas del MCP local, ejecutar con argumentos JSON y confirmación. No existe todavía una vinculación automática con el chat.

Los archivos adjuntos de hasta 64 MB se almacenan por SHA-256 en data/objects y el historial en data/studio.json. Para respaldarlos, copiar toda la carpeta data con el servidor detenido. Los archivos de CAD se descargan desde cada cambio o versión liberada.
La aprobación de fabricación es un registro manual, no una certificación técnica.
El servidor escucha solo en el equipo local. No expone el proyecto a Internet.

## Comparador 3D (v0.3)
En cada repositorio, abre Comparar y selecciona dos cambios. Adjunta modelos STL (ASCII/binario) u OBJ para verlos en dos vistas sincronizadas. Las dimensiones se calculan en las unidades nativas del archivo; no se infiere si son mm. Límite de vista: 180.000 triángulos por malla; visualización simplificada para mallas densas. Los formatos F3D, STEP, BLEND y otros se conservan como archivos descargables; necesitan exportación STL u OBJ para visualizar.
La tabla de cambios compara el contenido de cada archivo por SHA-256.

## MCP de Flash Design Studio
Con la aplicación abierta, el servidor local responde en http://127.0.0.1:4180/mcp.
Para un cliente MCP local compatible (como Codex), registrar:
[mcp_servers.flash_studio]
url = "http://127.0.0.1:4180/mcp"
Reiniciar el cliente después de guardar la configuración. Esta configuración aún no ha sido aplicada.
Herramientas: list_repositories, get_repository, list_requests, create_request.
Una solicitud queda vinculada a la versión base al crearla. No ejecuta modificaciones CAD; si la rama avanzó, debes abrir una nueva solicitud para esa versión.
ChatGPT en navegador no puede acceder directamente al localhost de tu PC; no publiques este servidor sin autenticación.

## Edición web
La carpeta docs contiene una aplicación estática para alojamiento web. La edición web guarda sus archivos y datos en IndexedDB del navegador; no comparte datos con la edición local y no puede usar Fusion/MCP directamente. No incluye modelos ni datos de producción.
