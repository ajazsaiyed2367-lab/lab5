const express = require('express');
var app = express();
var path = require('path');


app.set('views', path.join(__dirname, 'views'));
app.use(express.static(__dirname+'/public'));
app.set('view engine', 'ejs');


app.get('/',(req,res)=>{

  res.render('form');

})


app.listen(8080);
console.log("Web Server Started and Listening on port number 8080");

