const express = require ('express')
const app = express()

app.get('/', (req, res) =>{
    const str = "Hello"
    const arr = [1, 2, 3]
    res.render('index.ejs', {str, arr})
})
app.get('/about' , (req , res) => {
    // res.send("This is about page")
    res.render('about.ejs')
})
app.get('/contact',(req , res) => {
    res.redirect('/')
})

app.listen(3000)