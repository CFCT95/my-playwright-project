import { test, expect } from '@playwright/test';

const BASE_URL = 'https://api.demoblaze.com';

// El uso de .serial garantiza que los escenarios se ejecuten en orden
test.describe.serial('Pruebas de Servicios REST - Demoblaze API', () => {
  
  let dynamicUser: string;
  const sharedPassword = 'PasswordSeguro123!';

  test.beforeAll(() => {
    // Generamos un usuario único una sola vez para toda la suite
    dynamicUser = `qa_user_${Date.now()}`;
  });

  /**
   * ESCENARIO 1: Crear un nuevo usuario en signup
   */
  test('1. Crear un nuevo usuario en signup', async ({ request }) => {
    const payload = { username: dynamicUser, password: sharedPassword };
    
    console.log('\n--- CASO 1: Crear nuevo usuario ---');
    console.log('ENTRADA (Payload):', payload);

    const response = await request.post(`${BASE_URL}/signup`, { data: payload });
    const responseText = await response.text();

    console.log('SALIDA (Status Code):', response.status());
    console.log('SALIDA (Response Body):', responseText);

    expect(response.status()).toBe(200);
    // Validamos que la respuesta no contenga mensajes de error
    expect(responseText).not.toContain('errorMessage'); 
  });

  /**
   * ESCENARIO 2: Intentar crear un usuario ya existente
   */
  test('2. Intentar crear un usuario ya existente', async ({ request }) => {
    const payload = { username: dynamicUser, password: sharedPassword };
    
    console.log('\n--- CASO 2: Crear usuario existente ---');
    console.log('ENTRADA (Payload):', payload);

    const response = await request.post(`${BASE_URL}/signup`, { data: payload });
    const responseBody = await response.json();

    console.log('SALIDA (Status Code):', response.status());
    console.log('SALIDA (Response Body):', responseBody);

    expect(response.status()).toBe(200);
    // CORRECCIÓN: Ajustamos el string exacto que devuelve el backend (sin la 's')
    expect(responseBody.errorMessage).toBe('This user already exist.');
  });

  /**
   * ESCENARIO 3: Usuario y password correcto en login
   */
  test('3. Usuario y password correcto en login', async ({ request }) => {
    const payload = { username: dynamicUser, password: sharedPassword };
    
    console.log('\n--- CASO 3: Login correcto ---');
    console.log('ENTRADA (Payload):', payload);

    const response = await request.post(`${BASE_URL}/login`, { data: payload });
    const responseText = await response.text();

    console.log('SALIDA (Status Code):', response.status());
    console.log('SALIDA (Response Body):', responseText);

    expect(response.status()).toBe(200);
    expect(responseText).toContain('Auth_token:');
  });

  /**
   * ESCENARIO 4: Usuario y password incorrecto en login
   */
  test('4. Usuario y password incorrecto en login', async ({ request }) => {
    const payload = { username: dynamicUser, password: 'PasswordInvalidoErroneo999' };
    
    console.log('\n--- CASO 4: Login incorrecto ---');
    console.log('ENTRADA (Payload):', payload);

    const response = await request.post(`${BASE_URL}/login`, { data: payload });
    const responseBody = await response.json();

    console.log('SALIDA (Status Code):', response.status());
    console.log('SALIDA (Response Body):', responseBody);

    expect(response.status()).toBe(200);
    expect(responseBody.errorMessage).toBe('Wrong password.');
  });
});