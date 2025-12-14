const express = require('express');
const router = express.Router();

let estado = [];

router.get('/', (req, res) => {
  res.send(`
    <h2>| Estado del Sistema</h2>

    <form method="POST">
      <input name="Mensaje" placeholder="Mensaje" required />
      <button>Guardar</button>
    </form>

    <ul>
      ${estado.map(e => `<li>${e.mensaje}</li>`).join('')}
    </ul>

    <a href="/">⬅ </a>
  `);
});

router.post('/', (req, res) => {
  estado.push(req.body);
  res.redirect('/estado');
});

module.exports = router;
