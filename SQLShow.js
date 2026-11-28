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

app.get('/', (req, res) =>{
    var qry = `SELECT * FROM sql_crud`
    sql.query(qry, (error, data) =>{
        if(error) throw error
        res.render('SQLShow.ejs', {data})
    })
})

app.get('/createData', (req, res) =>{
    const {name, surname, age, dob} = req.query

    var qry = `INSERT INTO sql_crud (name, surname, age, dob) VALUES ('${name}', '${surname}', '${age}', '${dob}')`
    sql.query(qry, (error) =>{
        if(error) throw error
        console.log("Data Create Successfully")
    })
    res.redirect('/')
})

// PARAMS
app.get('/deleteData/:id', (req, res) =>{
    const deleteId = req.params.id

    var qry = `DELETE FROM sql_crud WHERE id='${deleteId}'`
    sql.query(qry, (error) =>{
        if(error) throw error
        console.log("Data Delete Succesfully")
    })
    res.redirect('/')
})

// QUERY
app.get('/editData', (req, res) =>{
    res.redirect('/')
})

app.listen(3000)