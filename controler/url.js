const {nanoid}=require('nanoid');
const  url  = require('../models/url')
async function handlegenerateshortUrl(req ,res){
    const shortId=nanoid(9);
    const body=req.body;
    if(!body || !body.url) return res.status(400).json({req:'url is required'})
  await  url.create({
         shortId:shortId,
         redirectUrl:body.url,

    })
    return res.json({
        id:shortId
    })

}
module.exports={handlegenerateshortUrl}
