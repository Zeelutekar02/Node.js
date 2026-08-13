// console.log("Hello1234");

const fs = require('fs')

// ReadData===>Sync
const data = fs.readFileSync('Text.txt', 'utf-8')
console.log(data);

// ReadData===>aSync
// fs.readFile('Text.txt', 'utf-8', (error,data) =>{
//     if(error) throw error
//     console.log(data);  
// })

// WriteData===>Sync
// fs.writeFileSync('Text.txt', 'This is WriteFile1234.')

// WriteData===>aSync
// fs.writeFile('Text.txt', 'utf-8', (error,data) =>{
//     if(error) throw error
//     console.log(data);
    
// })

// AppendData===>Sync
// fs.appendFileSync('Text.txt', 'This is a append data')

// AppendData===>aSync
// fs.appendFile('Text.txt', 'utf-8', (error, data) =>{
//     if(error) throw error
//     console.log(data);
// })

// Unlink===>Sync
// fs.unlinkSync('Text.txt')

// Unlink===>aSync
// fs.unlink('Text.txt', 'utf-8', (error) =>{
//     if(error) throw error
//     console.log(data);
    
// })
