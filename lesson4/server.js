const http=require('http')
const port=3000
const hostName='127.0.0.1'
const myServer=http.createServer((req,res)=>{
// res.end('Hello I am sady')
// res.writeHead(202,{ 'Content-Type': 'text/plain' });
res.writeHead(202,{ 'Content-Type': 'text/html' });
res.write("<h1>hello</>");
res.end();
})

myServer.listen(port,hostName,()=>{
    console.log(`server running succesfully at http://${hostName}:${port}`)
})