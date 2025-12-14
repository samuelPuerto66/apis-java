const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.use('/pacientes', require('./routes/pacientes'));
app.use('/doctores', require('./routes/doctores'));
app.use('/enfermeros', require('./routes/enfermeros'));
app.use('/citas', require('./routes/citas'));
app.use('/habitaciones', require('./routes/habitaciones'));
app.use('/medicamentos', require('./routes/medicamentos'));
app.use('/especialidades', require('./routes/especialidades'));
app.use('/areas', require('./routes/areas'));
app.use('/historiales', require('./routes/historiales'));
app.use('/estado', require('./routes/estado'));

app.get('/', (req, res) => {
  res.send(`
    <h1> Sistema Clinico </h1>
    <ul>
      <li><a href="/pacientes">Pacientes</a></li>
      <li><a href="/doctores">Doctores</a></li>
      <li><a href="/enfermeros">Enfermeros</a></li>
      <li><a href="/citas">Citas</a></li>
      <li><a href="/habitaciones">Habitaciones</a></li>
      <li><a href="/medicamentos">Medicamentos</a></li>
      <li><a href="/especialidades">Especialidades</a></li>
      <li><a href="/areas">Áreas</a></li>
      <li><a href="/historiales">Historiales</a></li>
      <li><a href="/estado">Estado</a></li>
    </ul>
  `);
});

app.listen(3000, () =>
  console.log('Sistema activo en http://localhost:3000')
);
