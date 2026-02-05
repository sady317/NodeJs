const http=require('http')
const fs=require('fs')
const port=2000
const hostName="127.0.0.1"

const server=http.createServer((req,res)=>{
    const handleUrl=(fileName,statusCode)=>{
 fs.readFile(fileName,(err,data)=>{
            res.writeHead(statusCode,{"content-type":"text/html"})
            res.write(data)
            res.end()
        })
    }
    if(req.url==="/"){
       handleUrl("./views/index.html",200)
    }
   else if(req.url==="/about"){
       handleUrl("./views/about.html",200)
    }
 else   if(req.url==="/contact"){
      handleUrl("./views/contact.html",200)
    }
    else{
        handleUrl("./views/error.html",404)
    }


})

server.listen(port,hostName,()=>{
console.log(`Succesfully server run at http://${hostName}:${port}`)
})