const express = require('express');
const router = express.Router();

let pacientes = [];

router.get('/', (req, res) => {
  res.send(`
    <h2>| Pacientes</h2>

    <form method="POST">
      <input name="Nombre" placeholder="Nombre" required />
      <input name="Edad" placeholder="Edad" required />
      <button>Guardar</button>
    </form>

    <ul>
      ${pacientes.map(p => `<li>${p.nombre} - ${p.edad} años</li>`).join('')}
    </ul>

    <a href="/">⬅ </a>
  `);
});

router.post('/', (req, res) => {
  pacientes.push(req.body);
  res.redirect('/pacientes');
});

module.exports = router;
