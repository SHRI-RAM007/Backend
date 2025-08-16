const express = require('express');

const router = express.Router();

const { duplicateLike } = require('../controllers/LikeController');
const { createComment } = require('../controllers/CommentController');
const { createPost } = require('../controllers/PostController');
const { getAllPosts } = require('../controllers/PostController');

router.get('/duplicate', duplicateLike);
router.post("/comments/create", createComment);
router.post("/posts/create", createPost);
router.get("/posts", getAllPosts);

module.exports = router;