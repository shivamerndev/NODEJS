const fs = require('fs');

fs.unlink('abcd.txt',function(err){
    if(err) console.log(err);
    else console.log('File deleted!'); // abcd.txt delete ho chuka hai.
})