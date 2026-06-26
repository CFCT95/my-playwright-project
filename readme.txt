PROYECTO DE AUTOMATIZACIÓN - PLAYWRIGHT

Este proyecto contiene la solución a la prueba técnica de automatización utilizando Playwright con TypeScript, dividida en suites de pruebas de UI (End-to-End) y API (Integración).

--- ESTRUCTURA DEL PROYECTO ---
.
├── tests/
│   ├── API/
│   │   └── demoblaze.api.spec.ts
│   └── e2e/
│       └── saucedemo.spec.ts
├── playwright.config.ts
├── package.json
└── readme.txt

--- REQUISITOS PREVIOS ---
1. Node.js (v14+).
2. Terminal posicionada en la raíz del proyecto.

--- INSTALACIÓN ---
1. Instalar dependencias: 
   npm install

2. Instalar navegadores (solo primera vez): 
   npx playwright install

--- EJECUCIÓN DE PRUEBAS ---
* Ejecutar todo el proyecto:
  npx playwright test

* Ejecutar solo Pruebas UI (Saucedemo):
  npx playwright test tests/e2e/saucedemo.spec.ts

* Ejecutar solo Pruebas API (Demoblaze):
  npx playwright test tests/API/demoblaze.api.spec.ts

* Modo visual (Headed) o Debug:
  npx playwright test --headed
  npx playwright test --debug

* Ver reporte HTML tras la ejecución:
  npx playwright show-report

--- ASPECTOS TÉCNICOS DESTACADOS ---
1. Estrategia E2E (UI): Implementación de flujo dinámico con selección aleatoria de productos (evitando hardcoding) y validación de integridad de datos en el carrito.
2. Gestión de API: Ejecución en serie (.serial) para garantizar dependencias lógicas y uso de timestamps para generar usuarios únicos (idempotencia), evitando colisiones en base de datos.
3. Auditoría de Calidad: Documentación técnica detallada en consola (Payloads/Status Codes) y detección proactiva de errores reales en el backend (inconsistencia ortográfica en API), lo que demuestra capacidad de análisis técnico.