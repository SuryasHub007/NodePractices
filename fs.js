const fs = require('fs');


//Folder Creations
if (!fs.existsSync('./docs')) {
    fs.mkdir('./docs', (err) => {
        if (err) {
            console.log(err.message);
        }
        else
            console.log("Folder is Created Successfully")
    })
    console.log("Here Here");
}

//File Write
fs.writeFile('./docs/File.txt', 'Hi Heartly Welcome Hi', (err) => {
    if (err)
        console.log(err.message);
    else
        console.log("File Written");
})


//File Read
if (!fs.existsSync('./docs/First.txt')) {
    fs.readFile('./docs/File.txt', (err, data) => {
        if (err)
            console.log(err.message);
        else
            console.log(data.toString());
    })
}


//File Deletion

// if (fs.existsSync('./docs/File.txt')) {
//     fs.unlink('./docs/File.txt', (err) => {

//         if (err)
//             console.log(err.message);
//         else
//             console.log("File Deleted Successfully");

//     });
// }


//Folder Deletion

// if (fs.existsSync('./docs')) {
//     fs.rmdir('./docs', (err) => {
//         if (err)
//             console.log(err.message);
//         else
//             console.log("Folder Deleted Suceessfully");
//     })
// }
