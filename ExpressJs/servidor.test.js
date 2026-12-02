import test from 'node:test';
import assert from 'node:assert/strict';
 
test('GET /saludo responde Hola', async () => {
  const respuesta = await fetch(
    'http://127.0.0.1:3000/saludo'
  );
  const texto = await respuesta.text();
 
  assert.equal(respuesta.status, 200);
  assert.equal(texto, 'Hola');
});

test('GET /jobs devuelve los tres empleos', async () => {
  const respuesta = await fetch(
    'http://127.0.0.1:3000/jobs'
  );
  const datos = await respuesta.json();
 
  assert.equal(respuesta.status, 200);
  assert.equal(Array.isArray(datos), true);
  assert.equal(datos.length, 3);
});
 
test('El filtro city devuelve solo Sevilla', async () => {
  const respuesta = await fetch(
    'http://127.0.0.1:3000/jobs?city=Sevilla'
  );
  const datos = await respuesta.json();
 
  assert.equal(respuesta.status, 200);
  assert.equal(datos.length, 2);
  for (const empleo of datos) {
    assert.equal(empleo.city, 'Sevilla');
  }
});

test('Una ciudad sin empleos devuelve un array vacio',
  async () => {
    const respuesta = await fetch(
      'http://127.0.0.1:3000/jobs?city=Cordoba'
    );
    const datos = await respuesta.json();
 
    assert.equal(respuesta.status, 200);
    assert.equal(Array.isArray(datos), true);
    assert.equal(datos.length, 0);
  }
);

test('Un empleo inexistente devuelve 404', async () => {
  const respuesta = await fetch(
    'http://127.0.0.1:3000/jobs/999'
  );
  const datos = await respuesta.json();
 
  assert.equal(respuesta.status, 404);
  assert.equal(datos.error, 'Empleo no encontrado');
});
 
test('Un identificador incorrecto devuelve 400',
  async () => {
    const respuesta = await fetch(
      'http://127.0.0.1:3000/jobs/abc'
    );
    const datos = await respuesta.json();
 
    assert.equal(respuesta.status, 400);
    assert.equal(
      datos.error,
      'El identificador debe ser un entero positivo'
    );
  }
);

