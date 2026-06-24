// importar librerias necesarias
import { test, expect } from '@playwright/test';

test('Purchase an item', async ({ page }) => {

  // Navegar a la página de inicio de sesión
  await page.goto('https://www.saucedemo.com/');

  // ingresar las credenciales de inicio de sesión
  await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
  await page.getByRole('textbox', {name: 'Password'}).fill('secret_sauce');
  await page.getByRole('button', {name: 'Login'}).click();

  // Obtener lista de productos visibles
  const itemsContainer = await page.locator('#inventory_container .inventory_item').all();

  // Si hay menos de 2 productos, conservar comportamiento original lanzando error
  if (itemsContainer.length < 2) {
    throw new Error('No hay suficientes productos para seleccionar 2 items.');
  }

  // Elegir dos índices aleatorios distintos (no necesariamente consecutivos)
  const count = itemsContainer.length;
  const randomIndex1 = Math.floor(Math.random() * count);
  let randomIndex2 = Math.floor(Math.random() * count);
  while (randomIndex2 === randomIndex1 && count > 1) {
    randomIndex2 = Math.floor(Math.random() * count);
  }

  // Tomar los dos elementos aleatorios seleccionados
  const randomItem1 = itemsContainer[randomIndex1];
  const randomItem2 = itemsContainer[randomIndex2];

  // Obtener el nombre, descripción y precio de ambos productos
  const itemName1 = (await randomItem1.locator('.inventory_item_name').textContent())?.trim() ?? '';
  const itemDescription1 = (await randomItem1.locator('.inventory_item_desc').textContent())?.trim() ?? '';
  const itemPrice1 = (await randomItem1.locator('.inventory_item_price').textContent())?.trim() ?? '';

  const itemName2 = (await randomItem2.locator('.inventory_item_name').textContent())?.trim() ?? '';
  const itemDescription2 = (await randomItem2.locator('.inventory_item_desc').textContent())?.trim() ?? '';
  const itemPrice2 = (await randomItem2.locator('.inventory_item_price').textContent())?.trim() ?? '';

  console.log(`Selected product 1: ${itemName1}`);
  console.log(`Product 1 description: ${itemDescription1}`);
  console.log(`Product 1 price: ${itemPrice1}`);
  console.log(`Selected product 2: ${itemName2}`);
  console.log(`Product 2 description: ${itemDescription2}`);
  console.log(`Product 2 price: ${itemPrice2}`);

  // Agregar ambos productos al carrito
  await randomItem1.getByRole('button', {name: 'Add to cart'}).click();
  await randomItem2.getByRole('button', {name: 'Add to cart'}).click();

  // Ir al carrito
  await page.locator('.shopping_cart_link').click();

  // comprobar que los productos agregados al carrito son los mismos que se seleccionaron
  const cartItems = await page.locator('.cart_item').all();

  const cartItemNames = await Promise.all(
    cartItems.map(ci => ci.locator('.inventory_item_name').textContent().then(t => t?.trim() ?? ''))
  );
  const cartItemDescriptions = await Promise.all(
    cartItems.map(ci => ci.locator('.inventory_item_desc').textContent().then(t => t?.trim() ?? ''))
  );
  const cartItemPrices = await Promise.all(
    cartItems.map(ci => ci.locator('.inventory_item_price').textContent().then(t => t?.trim() ?? ''))
  );

  // Validar que ambos productos estén en el carrito (sin alterar el resto del flujo)
  expect(cartItemNames).toContain(itemName1);
  expect(cartItemNames).toContain(itemName2);

  expect(cartItemDescriptions).toContain(itemDescription1);
  expect(cartItemDescriptions).toContain(itemDescription2);

  expect(cartItemPrices).toContain(itemPrice1);
  expect(cartItemPrices).toContain(itemPrice2);

  // Verificar que el botón de Checkout es visible y continuar con el flujo existente
  expect(page.getByRole('button', {name: 'Checkout'})).toBeVisible();
  await page.getByRole('button', {name: 'Checkout'}).click();

  // Rellenar la información personal
  await page.getByRole('textbox', {name: 'First Name'}).fill('Cristian');
  await page.getByRole('textbox', {name: 'Last Name'}).fill('Castano');
  await page.getByRole('textbox', {name: 'Zip/Postal Code'}).fill('12345');

  // Enviar la información
  await page.getByRole('button', {name: 'Continue'}).click();

  // Finalizar la compra
  await page.getByRole('button', {name: 'Finish'}).click();

  // Verificar mensaje de confirmación
  await expect(page.getByRole('heading', {name: 'Thank you for your order!'})).toBeVisible();

});