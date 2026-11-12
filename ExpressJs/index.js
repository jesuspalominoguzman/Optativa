import express from 'express'
const app = express()

const PORT = process.env.PORT ?? 3000

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`)
})

app.get('/', (req, res) => {
  res.send('Hola mundo desde Express')
})

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime()
  })
})

app.use((req, res, next) => {
  console.log('--- Nueva petición recibida ---')
  console.log('Método:', req.method)
  console.log('URL:', req.url)
  
  next()
})

app.use((req, res) => {
  res.status(404).send('No encontrado')
})

