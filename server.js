const express = require("express")
const app = express();
const PORT = 3001;

app.use(express.json());

let produtos = [
    {id: 1, nome: "Teclado Gamer", preco: 150, categoria: "Periféricos"},
    {id: 2, nome: "Monitor 24", preco: 900, categoria: "Monitores"},
    {id: 3, nome: "Mouse ", preco: 80, categoria: "Periféricos"},
    {id: 1, nome: "Monitor DELL 32", preco: 1800, categoria: "Monitores"},
]

app.get("/", ()=>{
    res.json({ok : true, mensagem: "API loja - online"})
})

app.get("/produtos" , ()=>{
    res.json(produtos);
})

app.listen(PORT,()=>{
    console.log(`Servidor rodadndo na http://localhost:${PORT}`)
})