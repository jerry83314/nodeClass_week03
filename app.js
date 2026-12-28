var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: './config.env' });

const DB = process.env.DATABASE.replace(
  '<password>',
  process.env.DATABASE_PASSWORD
);

// 連接資料庫
mongoose.connect("mongodb://localhost:27017/week03")
  .then(() => {
    console.log('連接資料庫成功')
  })

var indexRouter = require('./routes/index');
var postsRouter = require('./routes/posts');
var roomsRouter = require('./routes/rooms');
var usersRouter = require('./routes/users');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/posts', postsRouter);
app.use('/rooms', roomsRouter);
app.use('/users', usersRouter);

module.exports = app;
