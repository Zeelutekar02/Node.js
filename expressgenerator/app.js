var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors')
var mongoose = require('mongoose');
require('dotenv').config();
require("node:dns").setServers(["8.8.8.8", "1.1.1.1"]);
mongoose.connect(process.env.MONGO_URL)
    
  .then(() =>{
      console.log("Connection Success")
  })
  .catch((error) =>{
      console.log(error)
  })


var NodeMailerRouter = require('./routes/NodeMailer')
var AuthAPIRouter = require('./routes/AuthAPI')
var Project3StudentMarksAPIRouter = require('./routes/Project3StudentMarksAPI')
var Project2StudentAPIRouter = require('./routes/Project2StudentAPI')
var Project1UserAPIRouter = require('./routes/Project1UserAPI')
var MulterRouter = require('./routes/Multer')
var PasswordSecuringBcryptRouter = require('./routes/PasswordSecuringBcrypt')
var SchemaValidationRouter = require('./routes/SchemaValidation')
var PracticeAPIRouter = require('./routes/PracticeAPI');
var APIStatusCodeRouter = require('./routes/APIStatusCode');
var demoRouter = require('./routes/demo');
var usersRouter = require('./routes/users');
const Multer = require('./model/Multer');

var app = express();

app.get('/', (req,res) =>{
    res.status(200).json({
        status : 'Success',
        message : 'Server Is Working'
    })
})

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(cors())

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', demoRouter);
app.use('/APIStatusCode', APIStatusCodeRouter);
app.use('/PracticeAPI', PracticeAPIRouter);
app.use('/SchemaValidation', SchemaValidationRouter);
app.use('/PasswordSecuringBcrypt', PasswordSecuringBcryptRouter);
app.use('/Multer', MulterRouter)
app.use('/users', usersRouter);
app.use('/Project1UserAPI', Project1UserAPIRouter)
app.use('/Project2StudentAPI', Project2StudentAPIRouter)
app.use('/Project3StudentMarksAPI', Project3StudentMarksAPIRouter)
app.use('/AuthAPI', AuthAPIRouter)
app.use('/NodeMailer', NodeMailerRouter)



// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
