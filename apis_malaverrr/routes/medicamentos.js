const express = require('express');
const router = express.Router();

let medicamentos = [];

router.get('/', (req, res) => {
  res.send(`
    <h2>| Medicamentos</h2>

    <form method="POST">
      <input name="Nombre" placeholder="Nombre" required />
      <input name="Dosis" placeholder="Dosis" required />
      <button>Guardar</button>
    </form>

    <ul>
      ${medicamentos.map(m => `<li>${m.nombre} - ${m.dosis}</li>`).join('')}
    </ul>

    <a href="/">⬅ </a>
  `);
});

router.post('/', (req, res) => {
  medicamentos.push(req.body);
  res.redirect('/medicamentos');
});

module.exports = router;
