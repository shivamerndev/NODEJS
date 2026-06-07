let fs = require('fs');

fs.appendFile("abcd.txt"," appended data", function (err){
    if (err) console.log(err);
    console.log('The "appended data" was appended to file!');
})