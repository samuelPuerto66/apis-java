const express = require('express');
const router = express.Router();

let habitaciones = [];

router.get('/', (req, res) => {
  res.send(`
    <h2>| Habitaciones</h2>

    <form method="POST">
      <input name="Numero" placeholder="Numero" required />
      <input name="Tipo" placeholder="Tipo" required />
      <button>Guardar</button>
    </form>

    <ul>
      ${habitaciones.map(h => `<li>Hab ${h.numero} - ${h.tipo}</li>`).join('')}
    </ul>

    <a href="/">⬅ </a>
  `);
});

router.post('/', (req, res) => {
  habitaciones.push(req.body);
  res.redirect('/habitaciones');
});

module.exports = router;
