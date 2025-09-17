const express = require("express");
const path = require("path");
const app = express();
const port = 80;

const public = path.join(__dirname,"./");
app.use(express.static(path.join(public)));

//rota direta
app.get('/',(req,res) =>{
    const index = path.join(__dirname,'./views/index.html');
    res.status(200).sendFile(index);
});

app.get('/sheets/:name', (req,res) => {
    const index = path.join(__dirname,'./views/sheets.html');
    res.status(200).sendFile(index);
});

app.post('/sheets/:name', (req,res) => {
    const name = req.params;
    console.log(name);
});

//iniciando o servidor
app.listen(port, () => {
    console.log("servidor rodando na porta: "+port);
});