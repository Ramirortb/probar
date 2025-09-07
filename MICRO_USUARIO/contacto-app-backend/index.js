const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const estudianteRoutes = require('./routes/usuario');




const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());
app.use('/api/usuario',estudianteRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
