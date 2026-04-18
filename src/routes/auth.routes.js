const express=require('express');

const route=express.Router();

const authController=require('../controllers/auth.controller');



route.post('/register',authController.register);
route.post('/v1/login',authController.login);
route.get('/logout',authController.logout);




module.exports=route;

