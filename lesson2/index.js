const fs=require('fs')
fs.exists('demo2.txt' , (result)=>{
    if(result){
        console.log('found')
    }else{
        console.log('not found')
    }
})

// writeFile is use for write a text and remove previous
// appendFile is use for write text after the previous text 