var express = require('express')
const bodyParser = require ('body-parser')
var app = express()
var http = require ('http').Server(app)
var io = require ('socket.io')(http)

//servir contenido estatico 
app.use(express.static(__dirname))

//body parser
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:false}))

var mensajes = [
    {
        nombre: "admin",
        mensaje: "Bienvenidos todos!"
    }
]
//endpoints/uris/recursos
app.get('/mensajes', (req,res) =>{
    res.send(mensajes)
});

app.post('/mensajes', (req,res) =>{
    mensajes.push(req.body)
    io.emit('mensaje', req.body)
    res.sendStatus(200)
});


var server = http.listen(3000, ()=>{
    console.log("Servidor corriendo puerto: ", server.address().port);
})