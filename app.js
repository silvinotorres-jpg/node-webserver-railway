const express = require('express')
const app = express()
var hbs = require('hbs');

require('dotenv').config();
const PORT = process.env.PORT;

app.set('view engine', 'hbs');
hbs.registerPartials(__dirname+'/views/partials');
app.use(express.static('public'));

app.get('/',(req,res)=>{
    res.render('home',{
        nombre: 'Alexander Torres',
        titulo: 'Curso de Node'
    });
})

app.get('/elements',(req,res)=>{
    res.render('elements',{
        nombre: 'Alexander Torres',
        titulo: 'Curso de Node'
    });
});

app.get('/generic',(req,res)=>{
    res.render('generic',{
        nombre: 'Alexander Torres',
        titulo: 'Curso de Node'
    });
});


app.use(express.static('public'));

app.get('/hola-mundo', (req,res)=>{
    res.send('Hola mundo en su respectiva ruta')
})

app.get('/generic',(req, res)=>{
    res.sendFile(__dirname+'/public/generic.html')
});
app.get('/elemment',(req, res)=>{
    res.sendFile(__dirname+'/public/element.html')
});

app.use((req, res) => {
    res.status(404).sendFile(__dirname+'/public/404.html');
});

app.listen(PORT, ()=>{
    console.log(`Example app listenining al http://localhost:${PORT}`)
})