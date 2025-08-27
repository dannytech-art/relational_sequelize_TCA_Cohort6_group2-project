const express = require('express')
const app = express()
const port = 4500
app.use(express.json())

const router = require("./router/memberRoute")
const routerproject = require("./router/projectrouter")
app.use(routerproject)
app.use(router)
app.use("/set", (req,res)=>{
console.log("set")
})
app.listen(port,()=>{
    console.log(`app is running at port:${port}`);    
    
})
