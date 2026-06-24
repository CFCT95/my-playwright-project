const { chromium } = require('playwright');

(async () => {
  // Iniciar un navegador
  const browser = await chromium.launch({ headless: false }); // Cambia a true para ejecutar en modo headless

  // Abrir dos contextos
  const contextGoogle = await browser.newContext();
  const contextBing = await browser.newContext();

  // Abrir una página en cada contexto
  const pageGoogle = await contextGoogle.newPage();
  const pageBing = await contextBing.newPage();

  await pageGoogle.goto('https://www.google.com');
  await pageBing.goto('https://www.bing.com');

  // wait for timeout
  await pageGoogle.waitForTimeout(5000);
  await pageBing.waitForTimeout(5000);

  // Imprimir el título de cada página
  console.log('Título de Google:', await pageGoogle.title());
  console.log('Título de Bing:', await pageBing.title());

  // Cerrar el navegador
  await browser.close();
})();   





