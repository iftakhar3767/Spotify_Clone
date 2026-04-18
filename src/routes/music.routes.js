const express=require('express');

const route=express.Router();
const upload=require('../middlewares/multer.middleware');
const {authMiddleware,userauthMiddleware}=require('../middlewares/auth.middleware');

const musicController=require('../controllers/music.controller');

route.post('/create',authMiddleware,upload.single('file'),musicController.createMusic);
route.post('/album',authMiddleware,musicController.createAlbum);
route.get('/',userauthMiddleware,musicController.getAllMusics);
route.get('/albums',userauthMiddleware,musicController.getAlbums);
route.get('/albums/:id',userauthMiddleware,musicController.getAlbumbyId);




module.exports=route;