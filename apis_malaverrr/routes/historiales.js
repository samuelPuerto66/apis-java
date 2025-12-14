const express = require('express');
const router = express.Router();

let historiales = [];

router.get('/', (req, res) => {
  res.send(`
    <h2>| Historial </h2>

    <form method="POST">
      <input name="Paciente" placeholder="Paciente" required />
      <input name="Diagnostico" placeholder="Diagnostico" required />
      <button>Guardar</button>
    </form>

    <ul>
      ${historiales.map(h => `<li>${h.paciente}: ${h.diagnostico}</li>`).join('')}
    </ul>

    <a href="/">⬅ </a>
  `);
});

router.post('/', (req, res) => {
  historiales.push(req.body);
  res.redirect('/historiales');
});

module.exports = router;
