var express = require('express');
var router = express.Router();
const Room = require('../models/roomsModel');
const Post = require('../models/postsModel');

// 取得所有 rooms
router.get('/', async (req, res, next) => {
  const rooms = await Room.find().populate('post');
  res.status(200).json(
    {
      "status": "success",
      "data": rooms
    }
  );
});

// 新增一筆 rooms
router.post('/', async (req, res, next) => {
  try {
    const { name, content, price, post } = { ...req.body };
    if (name === undefined || content === undefined || price === undefined) {
      res.status(400).json(
        {
          "status": "false",
          "message": "格式錯誤"
        }
      );
    } else {
      const newRoom = await Room.create({
        name,
        content,
        price,
        post
      });
      res.status(200).json(
        {
          "status": "success",
          "data": newRoom
        }
      );
    }
  } catch (error) {
    res.status(400).json(
      {
        "status": "false",
        "Error": error
      }
    );
  }
});

// 刪除全部 rooms
router.delete('/', async (req, res, next) => {
  const rooms = await Room.deleteMany({});
  res.status(200).json(
    {
      "status": "success",
      "data": rooms
    }
  );
});

// 刪除單筆 rooms
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = { ...req.params }
    const delRoom = await Room.findByIdAndDelete(id);
    res.status(200).json(
      {
        "status": "success",
        "message": "刪除成功",
        "data": delRoom
      }
    );
  } catch (error) {
    res.status(400).json(
      {
        "status": "false",
        "message": "ID 輸入有誤",
        "Error": error
      }
    );
  }
});

// 更新單筆 rooms
router.patch('/:id', async (req, res, next) => {
  try {
    const { id } = { ...req.params };
    const { name, content, price } = { ...req.body };
    const updateRoom = await Room.findByIdAndUpdate(id, {
      name,
      content,
      price
    });
    res.status(200).json(
      {
        "status": "success",
        "message": "更新成功",
        "data": updateRoom
      }
    );
  } catch (error) {
    res.status(400).json(
      {
        "status": "false",
        "message": "ID 輸入有誤",
        "Error": error
      }
    );
  }
});

module.exports = router;
