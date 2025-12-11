const morgan = require('morgan');


const exp = require('express');
const app = exp();

app.listen(3000);

app.use(morgan("dev"));



//MiddleWare
 
// app.use((req, res) => {
    // console.log('Request Received');
    // console.log(req.host);
    // console.log(req.path);
    // console.log(req.method);
    // console.log('\n\n Middileware 1');

    // next();

// })



app.get('/', (req, res) => {
    // res.status(200).send('<h1>Surya Sankar Photography</h1>');
    res.sendFile('./docs/index.html', { root: __dirname });
});
app.get('/about', (req, res) => {
    res.sendFile('./docs/about.html', { root: __dirname });
});
// app.use((req, rest) => {
//     console.log('\n\nMiddileware 2');
    // next();
// })
app.get('/contact', (req, res) => {
    res.sendFile('./docs/contact.html', { root: __dirname });
});
app.get('/join', (req, res) => {
    res.sendFile('./docs/join.html', { root: __dirname });
});

app.get('/joinus', (req, res) => {
    res.redirect('./join');
})

app.use((req, res) => {
    res.sendFile('./docs/notfound.html', { root: __dirname });

})

//Middleware

//Browser------>Request------->Server-------{MiddleWare}-------->Response------<Browser