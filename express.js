const http = require("http")
const express = require("express")
const app = express()
app.use((req,res,next) =>{
    console.log("this is first middleware")
    next()
})
app.get("/products ", (req,res,next)=>{
    console.log(req.method+"request made to"+ req.url)
    res.send("<h1> Here is the list of all products. </h1>")

})
app.get("/categories",(req,res,next)=>{
    console.log(req.method+"request made to"+ req.url)
    res.send("<h1> Here is the list of all categories. </h1>")
    
})
app.post("/products ",(req,res,next)=>{
    res.send("<h1>A new product has been added</h1>")
})

app.post("/categories",(req,res,next)=>{
    res.send("<h1>A new category has been created.</h1>")
})

const server = http.createServer(app)
server.listen(3000)
