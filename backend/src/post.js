const express = require('express');
const router = express.Router();
const postController = require('../src/postController');
const upload = require('../src/multer');

router.post('/create', upload.single('image'), postController.createPost);
router.get('/search', postController.searchPosts);
router.post('/updateStatus', postController.updatePostStatus);
router.get('/pending', postController.getPendingPosts);

module.exports = router;
