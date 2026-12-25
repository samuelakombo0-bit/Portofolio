const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`La nuit tombe et ta commence ${port}`);
});

app.get('/', (req, res) => {
  res.send('Hello World!');
});