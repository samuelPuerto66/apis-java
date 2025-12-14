const express = require('express');
const router = express.Router();

let citas = [];

router.get('/', (req, res) => {
  res.send(`
    <h2>| Citas</h2>

    <form method="POST">
      <input name="Paciente" placeholder="Paciente " required />
      <input name="Doctor" placeholder="Doctor " required />
      <button>Guardar</button>
    </form>

    <ul>
      ${citas.map(c => `<li>${c.paciente} con ${c.doctor}</li>`).join('')}
    </ul>

    <a href="/">⬅ </a>
  `);
});

router.post('/', (req, res) => {
  citas.push(req.body);
  res.redirect('/citas');
});

module.exports = router;
