// const os=require('os')
// const {totalmem,freemem}=require('os')
// DESTRUCTURING
// console.log(os.userInfo())
// console.log(os.homedir())
// console.log(os.hostname())
// console.log(os.totalmem())
// console.log(freemem())

// console.log(__dirname)
// console.log(__filename)
const path= require('path')
// const extansionName=path.extname("index.html")
// console.log(extansionName)

const joinName=path.join(__dirname+'/../views')
console.log(joinName)