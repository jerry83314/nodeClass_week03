var express = require('express');
var router = express.Router();
const User = require('../models/usersModel');

// 取得所有 rooms
router.get('/', async (req, res, next) => {
  const users = await User.find();
  res.status(200).json(
    {
      "status": "success",
      "data": users
    }
  );
});

module.exports = router;
