const express=require('express');
const {connectDb}=require('./connection/url.js')
const app=express();

connectDb('mongodb://127.0.0.1:27017/short-url-db').then(()=>{
    console.log('connected')
});

const urlRout=require('./routes/url.js');
const port=8001;
app.use(express.json()); 
app.use(express.urlencoded({ extended: false }));
app.use('/url',urlRout);

app.listen(port,()=>{console.log(`server started at port : ${port}`)});