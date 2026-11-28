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
    console.log("Connection Succesfully")
})

app.get('/', (req, res) =>{
    var qry = `SELECT * FROM sql_crud`
    sql.query(qry, (error, data) =>{
        if(error) throw error
        res.render('SQL-updateData.ejs',{data, editData:null})
    })
})


app.get('/createData', (req, res) =>{
    const {id, name, surname, age, dob, emailid, phonenumber} = req.query
    var qry =''
    if(id != '')
    {
        qry = `UPDATE sql_crud SET name = '${name}', surname='${surname}', age='${age}', dob='${dob}', emailid='${emailid}', phonenumber='${phonenumber}' WHERE id='${id}'`
    }
    else
    {
        qry = `INSERT INTO sql_crud (name, surname, age, dob, emailid, phonenumber) VALUES ('${name}', '${surname}', '${age}', '${dob}', '${emailid}', '${phonenumber}')`
    }

    sql.query(qry, (error) =>{
        if(error) throw error
        console.log("UPDATE DATA SUCCESSFULLY");
    })
    res.redirect('/')
})

// Params
app.get('/deleteData/:id' , (req, res) =>{
    const deleteId = req.params.id

    var qry = `DELETE FROM sql_crud WHERE id='${deleteId}'`

    sql.query(qry, (error) =>{
        if(error) throw error
        console.log("Data Delete Successfully")
    })
    res.redirect('/')
})

// Query
app.get('/editData/:id', (req, res) =>{
    const editId = req.params.id

    var qry = `SELECT * FROM sql_crud WHERE id='${editId}'`

    var allQry = `SELECT * FROM sql_crud`
    sql.query(qry, (error, editData) =>{
        sql.query(allQry, (error, data) =>{
            console.log(editData);

            res.render('SQL-updateData.ejs', {data, editData: editData[0]})
        })
    })
})

app.listen(3000)