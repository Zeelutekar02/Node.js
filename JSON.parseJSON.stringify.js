// 11-08-26

const express = require('express')
const app = express()
const fs = require('fs')
const { stringify } = require('querystring')

app.set('view engine', 'ejs')


let arr = []

const readData = fs.readFileSync('data.json', 'utf-8')

if (readData != '')
{
    arr = JSON.parse(readData)
}
app.get('/', (req, res) =>{
    res.render('JSON.parseJSON.stringify.ejs')
})

app.get('/createData', (req, res) =>{
    const data = req.query
    console.log(data);

    arr.push(data)
    fs.writeFileSync('data.json', JSON.stringify(arr))
    res.redirect('/')
})

app.listen(3000, () => {
    console.log("Server started on port 3000")
})