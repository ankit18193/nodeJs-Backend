import express from 'express'
const app=express()

app.get('/',(req,res)=>{
    res.send("hello node from chotu")
})

app.get("/api/jokes",(req,res)=>{
    const jokes=[
        {
            id:1,
            title:'first joke',
            content:'this is first joke'
        },
        {
            id:2,
            title:'second  joke',
            content:'this is second joke'
        },
        {
            id:3,
            title:'third joke',
            content:'this is third joke'
        },
        {
            id:4,
            title:'fourth joke',
            content:'this is fourth joke'
        },
        {
            id:5,
            title:'fifth joke',
            content:'this is fifth joke'
        },
    ]
    res.send(jokes)
})

const port=process.env.PORT || 4000


app.listen(port,()=>{
    console.log(`port ready at http://localhost:${port}`)
})