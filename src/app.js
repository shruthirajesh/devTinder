console.log("starting ......")
const express = require('express');
const app = express()
app.use('/test',(req,res)=>{
    res.send("hello from the sds")

})
app.listen(3000, ()=> {
    console.log("sucessfully listening ")
})