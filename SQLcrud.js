const express = require('express')
const app = express()

const mysql = require('mysql')
const sql = mysql.createConnection({
    host :'localhost',
    user :'root',
    password :'',
    database :'sql_crud'
})

sql.connect((error) =>{
    if(error) throw error
    console.log("Connection Successfully");    
})

app.get('/',(req, res) =>{
    res.render('SQLcrud.ejs')
})

app.get('/createData',(req, res) =>{
    const {name, surname, age} = req.query

    var qry = `INSERT INTO sql_crud (name, surname, age) VALUES ('${name}', '${surname}', '${age}')`

    sql.query(qry, (error) =>{
        if(error) throw error
        console.log("Data Create Successfully")
    })
    res.redirect('/')
})

// params
app.get('/deleteData/:id', (req, res) =>{
    const deleteId = req.params.id
    res.redirect('/')
})

// query
app.get('/editData', (req, res) =>{
    res.redirect('/')
})

app.listen(3000)



