const fs = require('fs');
const express = require('express');
const app = express();
//const http = require('http');


const list = __filename;

app.use(express.json());

app.fs = fs.writeFile("html.txt", `This is a html txt file`,(err,res)=>{
    console.log("Welcome to html content file");
});

app.fs = fs.writeFile("css.txt", `welcome to css text file`,(err,res) => {
     console.log("GO to css.txt file to show this content");
});

app.fs = fs.writeFile("js.txt", `Welcome to show content of java script file`, (err,res)=>{
    console.log("For read js file go to the js.txt file");
});

app.fs = fs.writeFile("student.txt", `id : 5, name : Smit`,(err,res)=>{
    console.log("GET student data through student.txt");
});

// const server = http.createServer((req,res)=>{
//     console.log("server is created sucssessfully!");
// });

app.post('/', (req,res)=>{
    req.send(student.txt);
    req.send(js.txt);
    req.send(html.txt);
    req.end(css.txt);
});

app.get('/student',(req,res)=>{
    res.send(student.txt);
});

app.get('/js',(req,res)=>{
    res.send(js.txt);
});

app.get('/html',(req, res)=>{
    res.send(html.txt);
});

app.get('/css',(req, res)=>{
    res.send(css.txt);
});

app.get('/${list}',(req, res)=>{
    switch(list){
        case 'html':
            res.end(html.txt);
            break;

        case 'css':
            res.end(css.txt);
            break;

        case 'js':
            res.end(js.txt);
            break;

        case 'student':
            res.end(student.txt);
            break;
    }
});
//const choice = __filename;
app.listen(2000,()=>{
    // switch(choice){
    //     case 'html':
    //         res.end(html.txt);
    //         break;

    //     case 'css':
    //         res.end(css.txt);
    //         break;

    //     case 'js':
    //         res.end(js.txt);
    //         break;

    //     case 'student':
    //         res.end(student.txt);
    //         break;
    // }
    console.log("server is running on port 2000");
});

// server.listen(3000,()=>{
//     console.log("server is running on port 3000");
// });
