const http = require('http');
const fs = require('fs');
const { off } = require('process');


const server = http.createServer((req, res) => {

    //create server and check

    // console.log("Request Made");
    // console.log(req.url);
    // console.log(req.method); 




    //Respone Section and Simplify Routers

    res.setHeader('content-type', 'text/html');

    console.log(req.url);
    let path = './docs/';

    if (req.url == 'home' || req.url == '/') {
        path += 'index.html';
        res.statusCode = 200;
    }
    else if(req.url =='/home'){
        res.statusCode=301;
        res.setHeader('Location','/');
        res.end();
    }
    else if (req.url == '/contact') {
        path += 'Contact.html';
        res.statusCode = 200;
    }
    else if (req.url == '/about') {
        path += 'about.html';
        res.statusCode = 200;

    }

    //status code
    else {
        path += 'notfound.html';
        res.statusCode = 404;

    }
    fs.readFile(path, (err, data) => {
        if (err) {
            console.log(err.message);
            res.end();
        }

        else {
            res.end(data);
        }

    })


    // res.write("<h1>Welcome to Surya Sankar Photography</h1>");
    // res.write("<h4>Heartly Welcome</h4>")
    // res.end();
});

server.listen(3000, 'localhost', () => {
    console.log("Server is Listening");
})