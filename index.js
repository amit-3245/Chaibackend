require('dotenv').config()
const express = require('express');

const app = express();
const port = 4000;

// Route for homepage
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Route for /twitter
app.get('/twitter', (req, res) => {
  res.send('hiteshdotcom');
});

app.get('/login',(req, res) =>{
    res.send('<h1>please login at chai aur code')

app.get('/youtube', (req, res) =>{
    res.send("<h2>Chai aur code <h2>")
})

})
// Start server
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on http://localhost:${port}`);
});
