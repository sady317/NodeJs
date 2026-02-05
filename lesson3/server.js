const http=require('http')
const port=3000
const hostName='127.0.0.1'
const myServer=http.createServer((req,res)=>{
// res.end('Hello I am sady')
res.end('<h1>hello world</h1>')
})

myServer.listen(port,hostName,()=>{
    console.log(`server running succesfully at http://${hostName}:${port}`)
})