const express=require('express');
const router=express.Router();
const {handlegenerateshortUrl}=require('../controler/url')
router.post('/',handlegenerateshortUrl)
module.exports=router