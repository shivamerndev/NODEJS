const fs = require('node:fs');

fs.writeFile('abcd.txt','hey',function(err){
    if(err) {
        return console.log(err);
    }
   else console.log('The file was saved!');
})