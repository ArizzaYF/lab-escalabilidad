const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const INSTANCE_ID = process.env.INSTANCE_ID || 'Desconocida';

app.get('/api/v1/status', (req, res) => {
  res.json({
    status: 'OK',
    instancia: INSTANCE_ID,
    timestamp: new Date()
  });
});

app.listen(PORT, () =>
  console.log(`App corriendo en puerto ${PORT}`)
);
