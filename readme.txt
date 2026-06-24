Instrucciones para ejecutar las pruebas (macOS - zsh)

Requisitos previos:
1. Tener instalado Node.js (versión 14+ recomendada).
2. Abrir la terminal (zsh) en la carpeta del proyecto:
   /Users/cristiancastano/Documents/my-playwright-project

Pasos para ejecutar la prueba "saucedemo.spec.ts":

1) Instalar dependencias
   npm install

2) Instalar navegadores de Playwright (una sola vez)
   npx playwright install

3) Ejecutar la prueba específica
   npx playwright test tests/e2e/saucedemo.spec.ts

   - Esto correrá el test que selecciona dos productos y completa el flujo de compra.

4) Ejecutar todas las pruebas (opcional)
   npx playwright test

5) Ver el reporte en HTML (si se genera con el reporter por defecto)
   npx playwright show-report

Notas:

- Si necesitas ejecutar un test en modo interactivo para depurar, usa:
  npx playwright test tests/e2e/saucedemo.spec.ts --headed --debug

- Si quieres reintentar o cambiar timeout, ajusta las opciones en playwright.config.ts.

- Si la prueba falla por problemas de entorno (red, carga lenta), intenta aumentar el timeout o ejecutar en modo headed para ver qué pasa.
