const hello = (hname)=>{
    console.log(`Hello, ${hname}!`);
}

hello("Sivam");

// global obj
// console.log(global);  


setTimeout(() => {
    console.log("This is timeout function");
    clearInterval(timefun);
}, 5000);  

const timefun = setInterval(() => {
    console.log("This is interval function");
}, 1000); 


console.log(__dirname);
console.log(__filename);
