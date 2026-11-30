import express from "express"

const app=express()
const PORT=3000


app.get("/",(req,res)=>{

    return res.json({
        message:"Server is healthy"
        
    })
})


app.listen(PORT,()=>{
    console.log(`Server Started at port ${PORT}`)

})