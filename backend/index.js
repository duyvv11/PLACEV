const express = require('express')
const app=express()
const port=3000
const db = require('./models/')
app.get('/',async (req,res)=>{
    const users = await db.User.findAll()
    res.end(JSON.stringify(users,null,2))
})
app.listen(port,()=>{
    console.log(`server listen on port http://localhost:${port}`)
})