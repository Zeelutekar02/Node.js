const express = require('express')
const app = express()
const mongoClient = require('mongodb').MongoClient
const client = new mongoClient('mongodb://localhost:27017/')


client.connect()
    
    .then(() =>{
        console.log("Connection Successfull");
    })  
    .catch((error) =>{
        console.log(error);
    })

const database = client.db('test')
const TEST = database.collection('MongodbOperators')

app.get('/', async(req, res) =>{
    const data = await TEST.find().toArray()
    
    console.log(data);

    res.render('MongoDBClientCRUD.ejs', {data})
})

app.get('/createData', async(req, res) =>{
    const data = req.query

    await TEST.insertOne(data)
    res.redirect('/')
})

// PARAMS----DELETE-DATA
app.get('/deleteData/:id', (req, res) =>{
    const deleteId = req.params.id

    res.redirect('/')
})

// QUERY----UPDATE-DATA
app.get('/editData/:id', (req, res) =>{
    const editId = req.params.id

    res.redirect('/')
})

app.listen(3000, () => {
    console.log("Server started on port 3000");
}); 