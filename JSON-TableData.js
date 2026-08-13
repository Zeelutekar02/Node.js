// 12-08-26

const express = require('express')
const app = express()
const fs = require('fs')

let arr = []

const readData = fs.readFileSync('data.json', 'utf-8')

if(readData != '')
{
    arr = JSON.parse(readData)
}

app.get('/', (req, res) =>{
    res.render('JSON-TableData.ejs', {arr})
})

app.get('/createData', (req, res) =>{
    const data = req.query
    console.log(data);

    arr.push(data)

    fs.writeFileSync('data.json', JSON.stringify(arr))

    res.redirect('/')
    
})

// Params---PASS
app.get('/deleteData/:id', (req, res) =>{
    const deleteId = req.params.id
    arr.splice(deleteId, 1)

    fs.writeFileSync('data.json', JSON.stringify(arr))

    res.redirect('/')
})
app.listen(3000)