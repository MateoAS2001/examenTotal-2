const express = require('express');
const path = require('path');

const app = express();
const PORT = 4200;

// Carpeta donde Angular genera el build
app.use(express.static(path.join(__dirname, 'dist')));

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Cualquier otra ruta (FIX EXPRESS)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Frontend corriendo en puerto ${PORT}`);
});
