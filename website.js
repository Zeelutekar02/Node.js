const express = require('express')
const app = express()
const path = require('path')

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

app.use(express.static('D:/Node.js/Public-image'))

app.get('/product-image', (req, res) => {
    res.render("Productimage")
})

app.listen(3000, () => {
    console.log("Server started on port 3000")
})