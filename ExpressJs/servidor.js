import express from 'express';

const app = express();

const jobs = [
  { id: 1, title: 'Programador', city: 'Sevilla' },
  { id: 2, title: 'Soporte', city: 'Malaga' },
  { id: 3, title: 'Administrador', city: 'Sevilla' }
];

app.get('/jobs', (req, res) => {
  const ciudad = req.query.city;
  let resultado = jobs;
 
  if (ciudad !== undefined) {
    resultado = jobs.filter(
      empleo => empleo.city === ciudad
    );
  }
 
  res.json(resultado);
});
 
app.get('/jobs', (req, res) => {
  // Fallo deliberado: todavía ignora el filtro city.
  res.json(jobs);
});

app.get('/jobs/:id', (req, res) => {
  const id = Number(req.params.id);
 
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: 'El identificador debe ser un entero positivo'
    });
  }
 
  const empleo = jobs.find(
    elemento => elemento.id === id
  );
 
  if (empleo === undefined) {
    return res.status(404).json({
      error: 'Empleo no encontrado'
    });
  }
 
  res.json(empleo);
});

 
app.get('/saludo', (req, res) => {
  res.send('Hola');
});
 
app.listen(3000, () => {
  console.log('Servidor en http://127.0.0.1:3000');
});