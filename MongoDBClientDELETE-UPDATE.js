const express = require('express')
const app = express()
const mongoClient = require('mongodb').MongoClient
const OI = require('mongodb').ObjectId
const client = new mongoClient('mongodb://localhost:27017/')

client.connect()
    .then(() =>{
        console.log("Connection Successfull")
    })
    .catch((error) =>{
        console.log(error);
    })

const database = client.db('MongodbOperators')
const TEST = database.collection('test')

app.get('/', async(req, res) =>{
    
    const data = await TEST.find().toArray()

    console.log(data);
    res.render('MongoDBClientDELETE-UPDATE.ejs',{data, userData : null})
})

app.get('/createData', async (req, res) =>{

    const data = req.query

    if(data.id != '')
    {
        await TEST.updateOne({_id: new OI (data.id)}, {$set : data})
    }
    else
    {
        await TEST.insertOne(data)
    }

    res.redirect('/')
})

// PARAMS
app.get('/deleteData/:id', async(req, res) =>{

    const deleteId = req.params.id

    await TEST.deleteOne({_id: new OI(deleteId)})

    res.redirect('/')
})

// QUERY
app.get('/editData/:id', async(req, res) =>{

    const editId = req.params.id

    const userData = await TEST.findOne({_id : new OI (editId)})
    const data = await TEST.find().toArray()
    console.log("userData ===> ===>", "userData");

    res.render('MongoDBClientDELETE-UPDATE.ejs', {userData, data})
})

app.listen(3000);